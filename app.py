from flask import Flask, send_from_directory, request, jsonify
import cv2
import numpy as np
import os
import base64
from datetime import datetime

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
OUTPUT_FOLDER = "static/outputs"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(OUTPUT_FOLDER, exist_ok=True)

# ── Serve static files from root folder ──────────────────────────────────────
@app.route('/')
def home():
    return send_from_directory('.', 'index.html')

@app.route('/terrce_analysis.html')
def analyzer():
    return send_from_directory('.', 'terrce_analysis.html')

@app.route('/<path:filename>')
def static_files(filename):
    return send_from_directory('.', filename)

# ── Sunlight Analysis Route ───────────────────────────────────────────────────
@app.route('/analyze', methods=['POST'])
def analyze():
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400

    # Save uploaded file
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    # Analyze sunlight zones (terrace-only, sky masked)
    img_base64, stats, tip = analyze_sunlight(filepath)
    if img_base64 is None:
        return jsonify({"error": "Could not process image"}), 500

    return jsonify({
        "success": True,
        "image": img_base64,
        "stats": stats,
        "tip": tip
    })


def detect_sky_mask(img, gray):
    """Detect and mask sky regions so only the terrace floor is analyzed.

    Strategy:
      1. Use color-based detection — sky pixels tend to be blue/bright-white.
      2. Use position heuristic — sky is typically in the upper portion.
      3. Use edge density — terrace floors have more texture than sky.
    """
    h, w = gray.shape

    # --- Method 1: Color-based sky detection (HSV) ---
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)

    # Detect blue sky (hue 90–130, saturation > 30, value > 80)
    blue_sky = cv2.inRange(hsv, (90, 30, 80), (130, 255, 255))

    # Detect bright white sky / overcast (low saturation, high value)
    white_sky = cv2.inRange(hsv, (0, 0, 200), (180, 40, 255))

    color_sky = cv2.bitwise_or(blue_sky, white_sky)

    # --- Method 2: Upper region heuristic ---
    # Sky is usually in the top 40% of the image
    upper_mask = np.zeros_like(gray)
    upper_mask[:int(h * 0.4), :] = 255

    # Combine: pixels that look like sky AND are in the upper region
    sky_mask = cv2.bitwise_and(color_sky, upper_mask)

    # --- Method 3: Edge density refinement ---
    # Terrace floors have edges/texture; sky is smooth
    edges = cv2.Canny(gray, 30, 100)
    edges_blur = cv2.GaussianBlur(edges, (21, 21), 0)

    # Where edge density is very low AND color looks like sky → confirm as sky
    low_edge = (edges_blur < 15).astype(np.uint8) * 255
    sky_mask = cv2.bitwise_and(sky_mask, low_edge)

    # Dilate to fill small gaps in sky mask
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25))
    sky_mask = cv2.dilate(sky_mask, kernel, iterations=2)

    # Smooth the mask boundary
    sky_mask = cv2.GaussianBlur(sky_mask, (31, 31), 0)
    _, sky_mask = cv2.threshold(sky_mask, 127, 255, cv2.THRESH_BINARY)

    # Terrace mask = inverse of sky
    terrace_mask = cv2.bitwise_not(sky_mask)

    return terrace_mask, sky_mask


def analyze_sunlight(image_path):
    """Analyze terrace image brightness → color-coded zone overlay.

    Colors:
      Red   = High Sunlight (bright areas)
      Yellow = Medium Sunlight
      Green  = Low Sunlight / Shade
    """
    img = cv2.imread(image_path)
    if img is None:
        return None, None, None

    img = cv2.resize(img, (800, 500))
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # ── Step 1: Detect terrace region (ignore sky) ────────────────────────────
    terrace_mask, sky_mask = detect_sky_mask(img, gray)

    # ── Step 2: Smooth brightness map ─────────────────────────────────────────
    blur = cv2.GaussianBlur(gray, (61, 61), 0)
    brightness = blur / 255.0

    # ── Step 3: Zone masks (applied only to terrace region) ───────────────────
    terrace_bool = terrace_mask > 127

    high_mask   = (brightness > 0.62) & terrace_bool
    medium_mask = (brightness > 0.35) & (brightness <= 0.62) & terrace_bool
    low_mask    = (brightness <= 0.35) & terrace_bool

    # ── Step 4: Color overlay ─────────────────────────────────────────────────
    # Red = High, Yellow = Medium, Green = Low
    overlay = img.copy()
    overlay[high_mask]   = [0, 0, 220]      # Red   (BGR: B=0, G=0, R=220)
    overlay[medium_mask] = [0, 220, 220]     # Yellow (BGR: B=0, G=220, R=220)
    overlay[low_mask]    = [0, 180, 0]       # Green  (BGR: B=0, G=180, R=0)

    # ── Step 5: Blend original + overlay (terrace only) ───────────────────────
    result = img.copy()
    terrace_region = cv2.addWeighted(img, 0.40, overlay, 0.60, 0)

    # Apply blended result only on terrace; keep sky as original
    result[terrace_bool] = terrace_region[terrace_bool]

    # Slightly darken sky to make terrace stand out
    sky_bool = ~terrace_bool
    result[sky_bool] = (img[sky_bool] * 0.5).astype(np.uint8)

    # ── Legend ────────────────────────────────────────────────────────────────
    legend = [
        ([0, 0, 220],   "High Sunlight"),
        ([0, 220, 220], "Medium Sunlight"),
        ([0, 180, 0],   "Low / Shade"),
    ]
    y = 28
    for color, label in legend:
        cv2.rectangle(result, (12, y - 12), (28, y + 4), color, -1)
        cv2.rectangle(result, (12, y - 12), (28, y + 4), (255, 255, 255), 1)
        cv2.putText(result, label, (36, y), cv2.FONT_HERSHEY_SIMPLEX,
                    0.5, (255, 255, 255), 2, cv2.LINE_AA)
        cv2.putText(result, label, (36, y), cv2.FONT_HERSHEY_SIMPLEX,
                    0.5, (0, 0, 0), 1, cv2.LINE_AA)
        y += 28

    # ── Timestamp ─────────────────────────────────────────────────────────────
    ts = datetime.now().strftime("%Y-%m-%d %H:%M")
    cv2.putText(result, f"TerraceIQ | {ts}", (12, 488),
                cv2.FONT_HERSHEY_SIMPLEX, 0.38, (200, 200, 200), 1)

    # ── Zone % stats (only counting terrace pixels) ───────────────────────────
    terrace_total = np.sum(terrace_bool)
    if terrace_total == 0:
        terrace_total = 1  # avoid division by zero

    stats = {
        "high":   round(float(np.sum(high_mask))   / terrace_total * 100, 1),
        "medium": round(float(np.sum(medium_mask)) / terrace_total * 100, 1),
        "low":    round(float(np.sum(low_mask))    / terrace_total * 100, 1),
    }

    # ── AI Tip ────────────────────────────────────────────────────────────────
    tip = generate_tip(stats)

    # ── Encode to base64 ─────────────────────────────────────────────────────
    _, buf = cv2.imencode('.jpg', result, [cv2.IMWRITE_JPEG_QUALITY, 92])
    img_b64 = base64.b64encode(buf).decode('utf-8')

    return img_b64, stats, tip


def generate_tip(stats):
    """Generate an AI gardening tip based on zone percentages."""
    high = stats["high"]
    medium = stats["medium"]
    low = stats["low"]

    if high > 60:
        return (
            "☀️ Your terrace gets strong sunlight! "
            "Tomatoes, Chillies, Brinjal, and Lady's Finger will thrive here. "
            "Consider adding shade nets for delicate herbs."
        )
    elif high > 35:
        return (
            "🌤️ Good mix of sunlight! "
            "You can grow Tomatoes and Chillies in sunny spots, "
            "and Mint, Coriander, Spinach in partially shaded areas."
        )
    elif medium > 50:
        return (
            "⛅ Your terrace has mostly medium sunlight. "
            "Ideal for leafy greens like Spinach, Fenugreek, Coriander, and Mint. "
            "Beans and Beetroot also do well here."
        )
    elif low > 50:
        return (
            "🌥️ Your terrace is mostly shaded. "
            "Try shade-loving plants like Lettuce, Spring Onion, Microgreens, and Methi. "
            "Consider vertical gardening to maximize light exposure."
        )
    else:
        return (
            "🌱 Your terrace has varied sunlight conditions. "
            "Use the zone map to place sun-loving plants in bright spots "
            "and shade-tolerant plants in darker areas for best results!"
        )


if __name__ == "__main__":
    print("[TerraceIQ] Sunlight Analyzer")
    print("[*] Open: http://127.0.0.1:5000")
    print("[*] Analyzer: http://127.0.0.1:5000/terrce_analysis.html")
    app.run(debug=True)
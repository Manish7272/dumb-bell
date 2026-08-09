# AI Algorithm

This document explains how the AI detects Push-ups.

---

# Step 1

Capture Webcam Frame

↓

React Webcam

↓

Base64 Image

---

# Step 2

Backend receives image.

↓

Decode Base64

↓

OpenCV Image

---

# Step 3

MediaPipe Pose

Detects

33 Body Landmarks

Examples

- Nose
- Shoulder
- Elbow
- Wrist
- Hip
- Knee
- Ankle

---

# Step 4

Extract Landmarks

Right Shoulder

↓

Right Elbow

↓

Right Wrist

---

# Step 5

Angle Calculation

Shoulder

↓

Elbow

↓

Wrist

↓

Calculate Elbow Angle

```

170°

↓

150°

↓

120°

↓

90°

```

---

# Step 6

Interpolation

90°

↓

100%

170°

↓

0%

---

# Step 7

Movement Detection

```

0%

↓

100%

↓

Direction Change

↓

Count++

```

---

# Step 8

Return JSON

```json
{
    "count": 12,
    "leftAngle": 93,
    "rightAngle": 91,
    "stage": "DOWN"
}
```

---

# Future Algorithms

- Squat Counter
- Curl Counter
- Plank Detection
- Deadlift Detection
- Jumping Jack Counter
- Shoulder Press
- Lunges
- Mountain Climbers

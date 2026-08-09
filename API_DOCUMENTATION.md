# API Documentation

## GET /

Health Check

Response

```json
{
  "message":"AI Fitness Backend Running"
}
```

---

## GET /pushup

Returns API status.

---

## POST /pushup/process

Processes one webcam frame.

Input

```json
{
  "image":"Base64 String"
}
```

Output

```json
{
  "count":5,
  "leftAngle":91,
  "rightAngle":92,
  "stage":"DOWN"
}
```

---

Future APIs

```

POST /squat/process

POST /curl/process

POST /plank/process

POST /deadlift/process

```

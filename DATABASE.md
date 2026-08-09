# Database Design

## Users Collection

```json
{
  "_id":"",
  "name":"",
  "email":"",
  "password":""
}
```

---

## Workout Collection

```json
{
  "_id":"",
  "userId":"",
  "exercise":"Push-up",
  "reps":30,
  "sets":3,
  "duration":240,
  "accuracy":97,
  "calories":45,
  "createdAt":""
}
```

---

# Analytics

Generated from Workout Collection

- Total Workouts
- Weekly Progress
- Monthly Progress
- Calories Burned
- Total Reps
- Average Accuracy
- Exercise Distribution
- Streaks

export function drawAngles(ctx, landmarks, angles) {

    if (!landmarks) return;

    if (!angles) return;

    // Left Elbow

    const left = landmarks[13];

    if (left) {

        ctx.font = "20px Arial";

        ctx.fillStyle = "#FFD700";

        ctx.fillText(

            `${Math.round(angles.left)}°`,

            left[0] + 15,

            left[1]

        );

    }

    // Right Elbow

    const right = landmarks[14];

    if (right) {

        ctx.font = "20px Arial";

        ctx.fillStyle = "#FFD700";

        ctx.fillText(

            `${Math.round(angles.right)}°`,

            right[0] + 15,

            right[1]

        );

    }

}
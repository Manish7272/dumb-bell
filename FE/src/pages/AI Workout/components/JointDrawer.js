export function drawJoints(ctx, landmarks) {

    if (!landmarks || landmarks.length === 0) return;

    landmarks.forEach((point) => {

        if (!point) return;

        const [x, y] = point;

        // Outer circle
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fillStyle = "#00FF66";
        ctx.fill();

        // White center
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();

    });

}
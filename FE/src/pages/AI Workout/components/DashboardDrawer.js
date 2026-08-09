export function drawDashboard(ctx, data) {

    ctx.fillStyle = "rgba(0,0,0,0.65)";

    ctx.fillRect(15, 15, 220, 170);

    ctx.fillStyle = "#ffffff";

    ctx.font = "20px Arial";

    ctx.fillText(`Pushups : ${data.count}`, 30, 45);

    ctx.fillText(`Left : ${Math.round(data.angles.left)}°`, 30, 80);

    ctx.fillText(`Right : ${Math.round(data.angles.right)}°`, 30, 115);

    ctx.fillStyle = "#00ff66";

    ctx.fillText(data.stage ?? "Tracking", 30, 150);

}
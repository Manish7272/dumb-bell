export const BODY_CONNECTIONS = [

    [11,13],
    [13,15],

    [12,14],
    [14,16],

    [11,12],

    [11,23],
    [12,24],

    [23,24],

    [23,25],
    [25,27],

    [24,26],
    [26,28]

];

export function drawSkeleton(ctx, landmarks){

    if(!landmarks) return;

    ctx.strokeStyle = "#00ff00";
    ctx.lineWidth = 4;

    BODY_CONNECTIONS.forEach(([a,b])=>{

        const p1 = landmarks[a];
        const p2 = landmarks[b];

        if(!p1 || !p2) return;

        ctx.beginPath();

        ctx.moveTo(p1[0], p1[1]);

        ctx.lineTo(p2[0], p2[1]);

        ctx.stroke();

    });

}
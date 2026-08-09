
// Camera
//    │
//    ▼
// <video>          <-- Live webcam
//    │
//    ▼
// <canvas>         <-- Transparent layer
// 

import { forwardRef, useEffect, useRef } from "react";

const CameraCanvas = forwardRef(({ width = 800, height = 600 }, webcamRef) => {

    const canvasRef = useRef(null);

    useEffect(() => {

        const canvas = canvasRef.current;

        canvas.width = width;
        canvas.height = height;

    }, [width, height]);

    return (

        <div
            style={{
                position: "relative",
                width,
                height
            }}
        >

            <video
                ref={webcamRef}
                style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: "scaleX(-1)"
                }}
                autoPlay
                playsInline
                muted
            />

            <canvas
                ref={canvasRef}
                id="overlayCanvas"
                style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none"
                }}
            />

        </div>

    );

});

export default CameraCanvas;



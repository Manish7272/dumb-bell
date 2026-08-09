// FE\src\pages\AI Workout\exercises\PushupCounter.jsx
import { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import CameraCanvas from "../components/CameraCanvas";
import { drawSkeleton } from "../components/SkeletonDrawer";
import { drawJoints } from "../components/JointDrawer";
import { drawAngles } from "../components/AngleDrawer";
import { renderFrame } from "../components/Renderer";

import { processWorkoutFrame } from "../services/ai_service";

function PushupCounter() {
  const runningRef = useRef(false);

  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  const [count, setCount] = useState(0);

  const [leftAngle, setLeftAngle] = useState(0);

  const [rightAngle, setRightAngle] = useState(0);

  const [status, setStatus] = useState("Waiting...");
  const [landmarks, setLandmarks] = useState([]);

  const [running, setRunning] = useState(false);


  const intervalRef = useRef(null);
  const processingRef = useRef(false);

  useEffect(() => {

    return () => {

      if (intervalRef.current) {

        clearInterval(intervalRef.current);

      }

    };

  }, []);

  useEffect(() => {

    const canvas = document.getElementById("overlayCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawSkeleton(ctx, landmarks);

    drawJoints(ctx, landmarks);

    drawAngles(ctx, landmarks, {

      left: leftAngle,

      right: rightAngle

    });

    renderFrame(ctx, {

      landmarks,

      angles: {

        left: leftAngle,

        right: rightAngle

      }

    });

  }, [landmarks]);


  const startWorkout = () => {

    console.log("Start button clicked");

    if (intervalRef.current) return;

    runningRef.current = true;

    setRunning(true);

    setStatus("Workout Started");

    intervalRef.current = setInterval(captureFrame, 200);

  };

  const stopWorkout = () => {

    runningRef.current = false;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setRunning(false);

    setStatus("Workout Stopped");

  };

  const captureFrame = async () => {

    if (!runningRef.current) return;

    if (!webcamRef.current) return;

    console.log("Capturing frame...");

    const image = webcamRef.current.getScreenshot();

    if (!image) return;

    try {

      const result = await processWorkoutFrame(image);

      console.log("==============");
      console.log(result);

      setCount(result.count);

      setLeftAngle(result.angles?.left ?? 0);

      setRightAngle(result.angles?.right ?? 0);

      setLandmarks(result.landmarks || []);

      setStatus(result.person ? "Tracking" : "No Person");

    }

    catch (error) {

      console.error(error);

      setStatus("Backend Error");

    }

  };

  return (
    <div style={{ padding: 20 }}>

      <h1>Push-up Counter</h1>

      <div
        style={{
          position: "relative",
          width: 800,
          height: 600
        }}
      >

        <Webcam
          ref={webcamRef}
          audio={false}
          mirrored
          screenshotFormat="image/jpeg"
          width={800}
          height={600}
          style={{
            position: "absolute",
            left: 0,
            top: 0
          }}
        />

        <canvas
          id="overlayCanvas"
          width={800}
          height={600}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none"
          }}
        />

      </div>

      <br /><br />

      <br /><br />

      <button onClick={startWorkout}>
        Start Workout
      </button>

      <button onClick={stopWorkout}>
        Stop Workout
      </button>

      <hr style={{ margin: "20px 0" }} />

      <div
        className="stats"
        style={{
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "10px",
          width: "300px",
          background: "#f8f8f8"
        }}
      >
        <h2>Push-up Counter</h2>

        <h1>{count}</h1>

        <p>
          <strong>Left Angle:</strong> {leftAngle}°
        </p>

        <p>
          <strong>Right Angle:</strong> {rightAngle}°
        </p>

        <p>
          <strong>Status:</strong> {status}
        </p>
      </div>

    </div>
  );
}

export default PushupCounter;
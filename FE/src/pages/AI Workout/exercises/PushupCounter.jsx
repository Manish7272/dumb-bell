import Webcam from "react-webcam";

function PushupCounter() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#111",
      }}
    >
      <Webcam
        audio={false}
        mirrored={true}
        screenshotFormat="image/jpeg"
        style={{
          width: "800px",
          borderRadius: "15px",
          border: "4px solid white",
        }}
      />
    </div>
  );
}

export default PushupCounter;
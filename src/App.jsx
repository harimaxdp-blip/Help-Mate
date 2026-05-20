export default function App() {
  return (
    <div
      style={{
        fontFamily: "Arial",
        textAlign: "center",
        padding: "100px 20px",
        background: "#f4f4f4",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          fontSize: "60px",
          color: "#222",
        }}
      >
        Help Mate
      </h1>

      <p
        style={{
          fontSize: "22px",
          color: "#555",
          maxWidth: "700px",
          margin: "20px auto",
        }}
      >
        Help Mate helps users find tools, guides,
        apps and simple support online.
      </p>

      <button
        style={{
          padding: "15px 30px",
          fontSize: "18px",
          border: "none",
          borderRadius: "10px",
          background: "#007bff",
          color: "white",
          cursor: "pointer",
        }}
      >
        Get Started
      </button>
    </div>
  );
}
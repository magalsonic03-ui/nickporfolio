import Header from "./components/Header";
import Home from "./pages/Home";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f1c2e, #1d2b44)",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        color: "white",
      }}
    >
      <Home />
    </div>
  );
}
export default App;

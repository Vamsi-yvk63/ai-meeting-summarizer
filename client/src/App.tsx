import SummaryForm from "./components/SummaryForm";

function App() {
  return (
    <div
      style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: 20,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center" }}>AI Meeting Summarizer</h1>
      <SummaryForm />
    </div>
  );
}

export default App;

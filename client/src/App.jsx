import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedHistory = localStorage.getItem("promptHistory");
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("promptHistory", JSON.stringify(history));
  }, [history]);

  const handleSubmit = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt.");
      return;
    }

    setLoading(true);
    setError("");
    setResponse("");

    try {
      const res = await fetch("http://localhost:5000/api/prompt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ prompt })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setResponse(data.reply);

      const newItem = {
        id: Date.now(),
        prompt,
        reply: data.reply,
      };

      setHistory([newItem, ...history]);
      setPrompt("");
    } catch (err) {
      setError(err.message || "Failed to fetch response.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setHistory([]);
    setResponse("");
    setPrompt("");
    setError("");
    localStorage.removeItem("promptHistory");
  };

  return (
    <div className="container">
      <h1>AI Prompt App</h1>

      <div className="card">
        <textarea
          placeholder="Enter your prompt here..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows="5"
        />

        <div className="button-row">
          <button onClick={handleSubmit} disabled={loading}>
            {loading ? "Generating..." : "Submit"}
          </button>
          <button className="clear-btn" onClick={handleClear}>
            Clear
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        {response && (
          <div className="response-box">
            <h2>Latest Response</h2>
            <p>{response}</p>
          </div>
        )}
      </div>

      <div className="history-section">
        <h2>Past Prompts</h2>
        {history.length === 0 ? (
          <p>No history yet.</p>
        ) : (
          history.map((item) => (
            <div className="history-card" key={item.id}>
              <p><strong>Prompt:</strong> {item.prompt}</p>
              <p><strong>Response:</strong> {item.reply}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
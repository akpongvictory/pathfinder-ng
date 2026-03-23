import { useState } from "react";

function Chat() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  function handleAsk() {
    let reply = "";

    const msg = message.toLowerCase();

    if (msg.includes("medicine") || msg.includes("doctor")) {
      reply =
        "To study Medicine in Nigeria, you need Biology, Chemistry, and Physics in UTME.";
    } else if (msg.includes("tech") || msg.includes("software") || msg.includes("coding")) {
      reply =
        "Tech careers like Software Engineering require Mathematics, Physics, and strong problem-solving skills.";
    } else if (msg.includes("business")) {
      reply =
        "Business-related courses require subjects like Economics, Mathematics, and Commerce.";
    } else if (msg.includes("law")) {
      reply =
        "To study Law, you need English, Literature, Government, and CRS.";
    } else {
      reply =
        "I’m still learning 🤖. Try asking about careers like tech, medicine, business, or law.";
    }

    setResponse(reply);
  }

  return (
    <div>
      <h1>Ask PathFinder AI 🤖</h1>

      <input
        type="text"
        placeholder="Ask a question..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={handleAsk}>Ask</button>

      {response && (
        <p>
          <strong>Answer:</strong> {response}
        </p>
      )}
    </div>
  );
}

export default Chat;
import { useState } from "react";

export default function Community({ navigate }) {
  console.log("Community component rendered ✅"); // debug

  const [name, setName] = useState("");
  const [group, setGroup] = useState("");

  const groups = [
    "Future Doctors Circle 🩺",
    "Tech Builders NG 💻",
    "Young CEOs Hub 💼",
    "Creative Minds Studio 🎨",
    "Education Leaders 📚",
  ];

  function handleJoin() {
    if (!name || !group) {
      alert("Please enter your name and select a group");
      return;
    }

    alert(`${name} joined ${group} 🎉`);
  }

  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1>🌍 PathFinder Community</h1>
      <p>Connect with students across Nigeria</p>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "10px", width: "250px" }}
        />
      </div>

      <div style={{ marginTop: "20px" }}>
        <select
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          style={{ padding: "10px", width: "270px" }}
        >
          <option value="">Select a group</option>
          {groups.map((g, index) => (
            <option key={index} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={handleJoin}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Join Group
        </button>
      </div>
    </div>
  );
}
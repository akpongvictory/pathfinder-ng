import { useState } from "react";

function Community() {
  const [name, setName] = useState("");
  const [group, setGroup] = useState("");

  function handleJoin() {
    alert(name + " joined " + group + " 🎉");
  }

  const groups = [
    "Future Doctors Circle 🩺",
    "Tech Builders NG 💻",
    "Young CEOs Hub 💼",
    "Creative Minds Studio 🎨",
    "Education Leaders 📚",
  ];

  return (
    <div>
      <h1>PathFinder Community 🌍</h1>

      <p>Connect with students across Nigeria</p>

      <input
        type="text"
        placeholder="Your name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <select onChange={(e) => setGroup(e.target.value)}>
        <option>Select a group</option>
        {groups.map((g, index) => (
          <option key={index}>{g}</option>
        ))}
      </select>

      <br /><br />

      <button onClick={handleJoin}>Join Group</button>
    </div>
  );
}

export default Community;
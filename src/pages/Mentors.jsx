function Mentors() {
  const mentors = [
    {
      name: "Acha Solomon",
      career: "Software Engineer",
      advice: "Start learning coding early and build projects.",
      bio: "A skilled developer who has built real-world apps. Excited to help you grow and succeed in tech.",
    },
    {
      name: "Dr. Lucky Edoho",
      career: "Medical Doctor",
      advice: "Focus on Biology, Chemistry, and consistent reading. with consistency everything is posible",
      bio: "An experienced doctor dedicated to saving lives. Happy to guide future medical professionals.",
    },
    {
      name: "Chiamaka Favor",
      career: "Business Analyst",
      advice: "Learn how money works and improve communication skills.",
      bio: "Works with top businesses to solve problems. Open to helping you understand business and succeed.",
    },
    {
      name: "Victory",
      career: "Graphic Designer",
      advice: "Practice design daily and build a strong portfolio.",
      bio: "A creative designer with strong projects. Ready to help you build your design journey.",
    },
  ];

  function handleConnect(name) {
    alert("Request sent to " + name + " 🎉");
  }

  return (
    <div>
      <h1>Find a Mentor 👥</h1>

      {mentors.map((mentor, index) => (
        <div key={index}>
          <h3>{mentor.name}</h3>
          <p><strong>Career:</strong> {mentor.career}</p>
          <p>{mentor.advice}</p>
          <p>{mentor.bio}</p>

          <button onClick={() => handleConnect(mentor.name)}>
            Connect
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Mentors;
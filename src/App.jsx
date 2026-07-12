import { useState } from "react";
import Home from "./pages/Home.jsx";
import Quiz from "./pages/Quiz.jsx";
import Result from "./pages/Result.jsx";
import Chat from "./pages/Chat.jsx";
import Mentors from "./pages/Mentors.jsx";
import Feed from "./pages/Feed.jsx";
import Community from "./pages/Community.jsx";

function App() {
  const [page, setPage] = useState("home");
  const [data, setData] = useState(null);

  function navigate(nextPage, info = null) {
    setPage(nextPage);
    if (info) setData(info);
  }

  return (
    <div>
      {/* DEBUG (REMOVE LATER) */}
      {/* <h3 style={{ textAlign: "center" }}>Current Page: {page}</h3> */}

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-links">
          <button onClick={() => navigate("home")}>Home</button>
          <button onClick={() => navigate("quiz")}>Quiz</button>
          <button onClick={() => navigate("chat")}>Ask me</button>
          <button onClick={() => navigate("mentors")}>Mentors</button>
          <button onClick={() => navigate("feed")}>Feed</button>
          <button onClick={() => navigate("community")}>Community</button>
        </div>
      </nav>

      {/* PAGES */}
      {page === "home" && <Home navigate={navigate} />}
      {page === "quiz" && <Quiz navigate={navigate} />}
      {page === "result" && <Result data={data} navigate={navigate} />}
      {page === "chat" && <Chat navigate={navigate} />}
      {page === "mentors" && <Mentors navigate={navigate} />}
      {page === "feed" && <Feed navigate={navigate} />}
      {page === "community" && <Community navigate={navigate} />}
    </div>
  );
}

export default App;
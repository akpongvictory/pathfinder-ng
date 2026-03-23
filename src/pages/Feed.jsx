function Feed() {
  const posts = [
    "🔥 Believe in yourself — your future is bright!",
    "📢 JAMB registration starts soon, stay prepared!",
    "💡 Tech skills are the future — start learning today!",
    "🎯 Your career choice today shapes your tomorrow.",
  ];

  return (
    <div>
      <h1>Inspiration Feed ✨</h1>

      {posts.map((post, index) => (
        <p key={index}>{post}</p>
      ))}
    </div>
  );
}

export default Feed;
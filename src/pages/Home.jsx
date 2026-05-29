function Home({ media, setMedia }) {
  const userName = localStorage.getItem("userName") || "User";

  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      const url = URL.createObjectURL(file);
      setMedia(url);
    }
  };

  return (
    <div className="home-page">
      <div
        className="media-box"
        style={{
          backgroundImage: `url(${
            media ||
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72"
          })`,
        }}
      >
        <h1>Welcome to {userName}</h1>
      </div>

      <div className="upload-box">
        <label>Replace Background Image/GIF</label>
        <input type="file" accept="image/*" onChange={handleUpload} />
      </div>
    </div>
  );
}

export default Home;
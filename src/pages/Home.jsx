function Home() {
  return (
    <div style={styles.hero}>
      <div style={styles.overlay}></div>

      <div style={styles.content}>
        <img
          src="/keerthi.jpg"   // Make sure this is inside public folder
          alt="Keerthi Rakshana Paranthaman"
          style={styles.image}
        />

        <h1 style={styles.name}>
          Keerthi Rakshana Paranthaman
        </h1>

        <p style={styles.description}>
          I’m a B.Tech Computer Science and Business Systems student passionate about building impactful tech solutions. I enjoy blending creativity with technology, especially in UI/UX design and socially driven projects.
        </p>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    height: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    color: "#F1F5F9"
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(10, 26, 47, 0.75)"  // Dark but not too heavy
  },

  content: {
    position: "relative",
    textAlign: "center",
    maxWidth: "750px",
    padding: "20px"
  },

  image: {
    width: "180px",
    height: "180px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "25px"
  },

  name: {
  fontSize: "42px",
  color: "#00E5FF",
  marginBottom: "20px",
  fontWeight: "700",
  textShadow: "0 0 15px rgba(0, 229, 255, 0.2)"
},


  description: {
    fontSize: "17px",
    lineHeight: "1.7",
    color: "#E2E8F0"
},
};

export default Home;

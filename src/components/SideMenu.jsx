import { Link } from "react-router-dom";

function SideMenu() {
  return (
    <div style={styles.menu}>
      <Link to="/" style={styles.link}>Home</Link>
      <Link to="/about" style={styles.link}>About</Link>
      <Link to="/skills" style={styles.link}>Skills</Link>
      <Link to="/internship" style={styles.link}>Internship</Link>
      <Link to="/projects" style={styles.link}>Projects</Link>
      <Link to="/contact" style={styles.link}>Contact</Link>
    </div>
  );
}

const styles = {
  menu: {
    position: "fixed",
    right: "30px",
    top: "50%",
    transform: "translateY(-50%)",
    display: "flex",
    flexDirection: "column",
    gap: "100px",
    backgroundColor: "rgba(10, 26, 47, 0.6)",
    padding: "500px 22px",
    borderRadius: "12px",
    backdropFilter: "blur(10px)",
    zIndex: 1000
  },

  link: {
    color: "#00E5FF",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "500"
  }
};

export default SideMenu;

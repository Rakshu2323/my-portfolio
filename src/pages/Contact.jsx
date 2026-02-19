function Contact() {
  return (
    <div style={styles.page}>
      <h1>Contact</h1>
      <p>Email: yourmail@example.com</p>
      <p>LinkedIn: linkedin.com/in/yourname</p>
      <p>GitHub: github.com/yourusername</p>
    </div>
  );
}

const styles = { page: { padding: "80px", textAlign: "center" } };

export default Contact;

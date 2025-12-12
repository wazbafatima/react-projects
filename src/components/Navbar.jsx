function Navbar() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="navbar">
      <h2>Wazba Fatima</h2>
      <ul>
        <li><a onClick={() => scrollToSection("home")}>Home</a></li>
        <li><a onClick={() => scrollToSection("about")}>About</a></li>
        <li><a onClick={() => scrollToSection("projects")}>Projects</a></li>
        <li><a onClick={() => scrollToSection("skills")}>Skills</a></li>
        <li><a onClick={() => scrollToSection("contact")}>Contact</a></li>
      </ul>
    </div>
  );
}

export default Navbar;

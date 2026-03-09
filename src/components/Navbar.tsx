const navItems = ["Home", "Projects", "Services", "About", "Contact"];

const Navbar = () => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 nav-pill rounded-full px-8 py-3">
      <ul className="flex gap-8">
        {navItems.map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;

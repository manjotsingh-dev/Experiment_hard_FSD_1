// Sidebar receives the list of sections, the currently active one, and a
// callback (passed down via props) to change it in the parent's state.
function Sidebar({ sections, activeSection, onSelectSection }) {
  return (
    <aside className="sidebar">
      <nav>
        {sections.map((section) => (
          <button
            key={section.key}
            className={`nav-item ${activeSection === section.key ? 'active' : ''}`}
            onClick={() => onSelectSection(section.key)}
          >
            <span className="icon">{section.icon}</span>
            {section.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;

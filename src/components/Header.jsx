// Header receives the college name and the currently logged in user via props
function Header({ collegeName, userName }) {
  return (
    <header className="header">
      <h1>{collegeName}</h1>
      <span className="user-pill">👤 {userName}</span>
    </header>
  );
}

export default Header;

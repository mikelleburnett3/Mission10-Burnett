const Header = () => {
    return (
    <header className="navbar navbar-dark bg-dark shadow-sm mb-4">
        <div className="container d-flex justify-content-center">
        <h1 className="navbar-brand d-flex align-items-center">
            <strong>The Bowling League Roster</strong>
        </h1>
        </div>
        <div className="container d-flex justify-content-center">
        <p className="text-light">
            This site provides a filtered list of bowlers from the Marlins and
            Sharks teams, including their full contact and team information.
        </p>
        </div>
    </header>
    );
};

export default Header;
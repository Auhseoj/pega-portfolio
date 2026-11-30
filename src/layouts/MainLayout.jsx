import { Link, Outlet } from 'react-router-dom';

export default function MainLayout() {
    return (
        <div>
            <header>
                <h1>Pega Portfolio</h1>
                <nav aria-label="Main Navigation">
                    <Link to="/">Home</Link> |{" "}
                    <Link to="/about">About</Link> |{" "}
                    <Link to="/projects">Projects</Link> |{" "}
                    <Link to="/contact">Contact</Link>
                </nav>
                <hr />
            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                <hr />
                <p>© 2026 Pega — IT-Elective 2 Portfolio Foundation</p>
            </footer>
        </div>
    );
}

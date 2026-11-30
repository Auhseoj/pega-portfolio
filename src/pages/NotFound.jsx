import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <section className="text-center py-20">
            <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">404 Error</p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">Page Not Found</h1>
            <p className="mt-3 text-slate-600 max-w-md mx-auto">
                Sorry, the page you are looking for does not exist or may have been moved.
            </p>
            <Link
                to="/"
                className="mt-6 inline-block bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
            >
                Back to Home
            </Link>
        </section>
    );
}
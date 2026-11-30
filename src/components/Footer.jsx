export default function Footer() {
    return (
        <footer className="bg-white border-t border-slate-200 mt-16">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-600">
                <p>© {new Date().getFullYear()} Joeshua M. Pega. All rights reserved.</p>
                <div className="flex gap-4">
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-indigo-600 font-medium"
                    >
                        GitHub
                    </a>
                    <a href="mailto:joeshuapega@gmail.com" className="hover:text-indigo-600 font-medium">
                        Email
                    </a>
                </div>
            </div>
        </footer>
    );
}
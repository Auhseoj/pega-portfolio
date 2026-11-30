import { useState } from 'react';

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState({ type: '', text: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
            setStatus({ type: 'error', text: 'Please fill out all fields before sending.' });
            return;
        }
        if (!form.email.includes('@')) {
            setStatus({ type: 'error', text: 'Please enter a valid email address.' });
            return;
        }
        setStatus({
            type: 'success',
            text: `Thanks, ${form.name}! Your message has been prepared. You can also email me directly at joeshuapega@gmail.com.`,
        });
        setForm({ name: '', email: '', message: '' });
    };

    return (
        <section className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-900">Contact Me</h1>
            <p className="mt-2 text-slate-600">
                Have a question, project idea, or opportunity? Reach out through any channel below.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <a
                    href="mailto:joeshuapega@gmail.com"
                    className="p-4 bg-white rounded-xl border border-slate-200 hover:border-indigo-400 transition"
                >
                    <p className="text-xs font-semibold text-indigo-600 uppercase">Email</p>
                    <p className="mt-1 font-medium text-slate-900 break-all">joeshuapega@gmail.com</p>
                </a>
                <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 bg-white rounded-xl border border-slate-200 hover:border-indigo-400 transition"
                >
                    <p className="text-xs font-semibold text-indigo-600 uppercase">GitHub</p>
                    <p className="mt-1 font-medium text-slate-900">://github.com</p>
                </a>
            </div>

            <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-8 bg-white p-6 rounded-xl border border-slate-200 space-y-4"
            >
                <h2 className="text-lg font-semibold text-slate-900">Send a Quick Message</h2>

                {status.text && (
                    <div
                        role="alert"
                        className={`p-3 rounded-lg text-sm font-medium ${status.type === 'error'
                                ? 'bg-red-50 text-red-700 border border-red-200'
                                : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            }`}
                    >
                        {status.text}
                    </div>
                )}

                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                        Your Name
                    </label>
                    <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        placeholder="Juan Dela Cruz"
                    />
                </div>

                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                        Email Address
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        placeholder="juan@example.com"
                    />
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                        Message
                    </label>
                    <textarea
                        id="message"
                        rows="4"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                        placeholder="Write your message here..."
                    />
                </div>

                <button
                    type="submit"
                    className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 transition cursor-pointer"
                >
                    Send Message
                </button>
            </form>
        </section>
    );
}

export default function ProjectCard({ title, description, image, alt, tags, repoUrl, liveUrl }) {
    return (
        <article className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
            <img
                src={image}
                alt={alt}
                className="w-full h-48 object-cover border-b border-slate-100"
            />
            <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-600 flex-1">{description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="text-xs font-medium bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex gap-4 text-sm font-medium">
                    {repoUrl && (
                        <a
                            href={repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-indigo-600 hover:underline"
                        >
                            GitHub Code →
                        </a>
                    )}
                    {liveUrl && (
                        <a
                            href={liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-slate-700 hover:text-indigo-600 hover:underline"
                        >
                            Live Demo →
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}
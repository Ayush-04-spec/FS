import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useBlogs } from "../Context/BlogContext";
import { useTranslation } from 'react-i18next';

const Blogs = () => {
  const { t } = useTranslation();
  const { blogs, loading, fetchBlogs } = useBlogs();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogs();
  }, []);

  //  Convert HTML → Plain text
  const stripHtml = (html) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-[var(--accent-primary)]">
        {t('pages.blogs.loading')}
      </div>
    );
  }

  return (
    <section className="min-h-screen pt-28 pb-20 bg-[var(--bg-base)]">
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16" data-animate>
          <h1 className="section-heading md:!text-5xl text-[var(--accent-primary)] drop-shadow-[0_0_20px_var(--accent-glow)]">
            {t('pages.blogs.heading')}
          </h1>
          <p className="text-[var(--text-secondary)] mt-3">
            {t('pages.blogs.subtitle')}
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs
            .filter((blog) => blog.published)
            .map((blog) => (
              <div
                key={blog.id}
                data-animate
                onClick={() => navigate(`/blogs/${blog.slug}`)}
                className="card cursor-pointer flex flex-col !p-0 overflow-hidden"
              >
                {/* Image */}
                <div className="h-44 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]">
                  {blog.coverImage ? (
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover opacity-90 transition-opacity hover:opacity-100"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[var(--text-muted)] text-sm">
                      {t('pages.blogs.noCoverImage')}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="badge self-start mb-3">
                    {new Date(blog.createdAt).toDateString()}
                  </p>

                  <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-3 line-clamp-2">
                    {blog.title}
                  </h2>

                  {/* CLEAN TEXT PREVIEW */}
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed line-clamp-3 mb-4">
                    {stripHtml(blog.content).slice(0, 140)}...
                  </p>

                  <div className="mt-auto pt-2 text-[var(--accent-cold)] font-medium text-sm drop-shadow-[0_0_8px_var(--accent-cold-glow)] uppercase tracking-wider">
                    {t('pages.blogs.card.readMore')} →
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Empty state */}
        {!loading && blogs.length === 0 && (
          <p className="text-center text-[var(--text-muted)] mt-10">
            {t('pages.blogs.empty.message')}
          </p>
        )}
      </div>
    </section>
  );
};

export default Blogs;

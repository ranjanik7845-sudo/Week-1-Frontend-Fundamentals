
import React from "react";

function BlogCard({ post, onReadMore }) {
  return (
    <article className="blog-card">
      <div className="blog-image">
        <img src={post.image} alt={post.title} />

        <span className="blog-category">
          {post.category}
        </span>
      </div>

      <div className="blog-content">
        <div className="blog-meta">
          <span>✍ {post.author}</span>
          <span>{post.readTime}</span>
        </div>

        <h3>{post.title}</h3>

        <p>{post.description}</p>

        <div className="blog-bottom">
          <span className="blog-date">
            {new Date(post.date + "T00:00:00").toLocaleDateString(
              "en-IN",
              { day: "numeric", month: "short", year: "numeric" }
            )}
          </span>

          <button
            className="read-more"
            onClick={() => onReadMore(post)}
          >
            Read More →
          </button>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;

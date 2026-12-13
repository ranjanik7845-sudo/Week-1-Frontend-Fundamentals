
import React, { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BlogCard from "./components/BlogCard";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import Footer from "./components/Footer";

import posts from "./data/posts.json";

import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Stories");
  const [selectedPost, setSelectedPost] = useState(null);

  const categories = [
    "All Stories",
    ...new Set(posts.map((post) => post.category))
  ];

  // Search and category filtering
  const filteredPosts = posts.filter((post) => {
    const searchText = searchTerm.toLowerCase().trim();

    const matchesSearch =
      post.title.toLowerCase().includes(searchText) ||
      post.category.toLowerCase().includes(searchText) ||
      post.description.toLowerCase().includes(searchText) ||
      post.author.toLowerCase().includes(searchText);

    const matchesCategory =
      activeCategory === "All Stories" ||
      post.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">

      {/* Navigation */}
      <Navbar />

      <main>

        {/* Hero Section */}
        <Hero />

        {/* Categories Section */}
        <section className="categories-section" id="categories">

          <div className="section-heading">
            <span className="section-label">
              EXPLORE BY CAUSE
            </span>

            <h2>Ways to Make a Difference</h2>

            <p>
              Discover different ways to spread kindness
              and support your community.
            </p>
          </div>

          <div className="category-cards">

            {[
              { icon: "🍲", name: "Food Donation" },
              { icon: "📚", name: "Education Support" },
              { icon: "💚", name: "Elderly Care" },
              { icon: "🐾", name: "Animal Welfare" },
              { icon: "👕", name: "Clothes Donation" },
              { icon: "🌱", name: "Community Service" }
            ].map((item) => (

              <button
                className="cause-card"
                key={item.name}
                onClick={() => {
                  setActiveCategory(item.name);

                  document.getElementById("stories").scrollIntoView({
                    behavior: "smooth"
                  });
                }}
              >
                <span className="cause-icon">
                  {item.icon}
                </span>

                <span>{item.name}</span>

                <span className="cause-arrow">↗</span>
              </button>

            ))}

          </div>
        </section>

        {/* Blog Stories Section */}
        <section className="stories-section" id="stories">

          <div className="section-heading">
            <span className="section-label">
              READ. LEARN. INSPIRE.
            </span>

            <h2>Stories That Matter</h2>

            <p>
              Real issues. Inspiring stories. Positive change.
            </p>
          </div>

          {/* Search and Category Filter */}
          <div className="stories-controls">

            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />

            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

          </div>

          {/* Search Results Count */}
          <div className="results-info">

            <span>
              Showing <strong>{filteredPosts.length}</strong> stories
            </span>

            <span>Small Acts, Big Changes ♡</span>

          </div>

          {/* Blog Cards */}
          {filteredPosts.length > 0 ? (

            <div className="blog-grid">

              {filteredPosts.map((post) => (

                <BlogCard
                  key={post.id}
                  post={post}
                  onReadMore={setSelectedPost}
                />

              ))}

            </div>

          ) : (

            /* No Results Message */
            <div className="no-results">

              <span>🔎</span>

              <h3>No stories found!</h3>

              <p>
                We couldn't find any matching stories.
                Try another search term or category.
              </p>

              <button
                className="reset-button"
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("All Stories");
                }}
              >
                View All Stories
              </button>

            </div>

          )}

        </section>

        {/* Mission Section */}
        <section className="mission-section" id="about">

          <div>
            <span className="section-label">
              OUR BELIEF
            </span>

            <h2>Be the Change You Wish to See.</h2>

            <p>
              A better society begins with each one of us.
              A little kindness can create a lifetime of hope.
            </p>
          </div>

          <a href="#stories" className="mission-button">
            Discover Inspiring Stories →
          </a>

        </section>

      </main>

      {/* Footer */}
      <Footer />

      {/* Read More Article Popup */}
      {selectedPost && (

        <div
          className="modal-overlay"
          onClick={() => setSelectedPost(null)}
        >

          <div
            className="article-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >

            <button
              className="modal-close"
              onClick={() => setSelectedPost(null)}
              aria-label="Close article"
            >
              ×
            </button>

            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="modal-image"
            />

            <div className="modal-body">

              <span className="modal-category">
                {selectedPost.category}
              </span>

              <h2 id="modal-title">
                {selectedPost.title}
              </h2>

              <div className="modal-meta">
                By {selectedPost.author} · {selectedPost.readTime}
              </div>

              <p>{selectedPost.description}</p>

              <p>
                Every positive action matters. By spreading awareness
                and supporting people around us, we can help create
                a more caring and responsible community.
              </p>

              <button
                className="primary-button"
                onClick={() => setSelectedPost(null)}
              >
                Back to Stories
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;

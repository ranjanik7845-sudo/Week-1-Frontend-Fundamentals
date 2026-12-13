
import React from "react";

function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange
}) {
  return (
    <div className="category-filters">
      {categories.map((category) => (
        <button
          key={category}
          className={
            activeCategory === category
              ? "category-button active"
              : "category-button"
          }
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;

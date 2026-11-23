
function CategoryFilter({
  categories,
  activeCategory,
  onCategoryChange
}) {
  return (
    <div className="category-filter">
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

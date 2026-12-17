
function CategoryFilter({
  categories,
  selectedCategory,
  setSelectedCategory
}) {
  return (
    <div className="category-filter" aria-label="Koolituste kategooriad">
      <button
        className={selectedCategory === "Kõik" ? "active" : ""}
        onClick={() => setSelectedCategory("Kõik")}
      >
        Kõik
      </button>

      {categories.map((category) => (
        <button
          key={category}
          className={selectedCategory === category ? "active" : ""}
          onClick={() => setSelectedCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;

import React, { useEffect, useRef, useState } from "react";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";
import "./ExploreFood.css";

const CATEGORIES = ["All", "Biryani", "Burger", "Cake", "Ice cream", "Pizza", "Rolls", "Salad", "Sweets", "Drinks"];

const ExploreFood = () => {
  const [category, setCategory] = useState("All");
  const [inputValue, setInputValue] = useState("");
  const [searchText, setSearchText] = useState("");
  const chipsRef = useRef(null);

  // debounce input -> searchText
  useEffect(() => {
    const t = setTimeout(() => setSearchText(inputValue.trim()), 300);
    return () => clearTimeout(t);
  }, [inputValue]);

  // scroll chips left/right for keyboard / desktop buttons
  const scrollChips = (dir = "right") => {
    if (!chipsRef.current) return;
    const el = chipsRef.current;
    const offset = dir === "right" ? el.clientWidth * 0.6 : -el.clientWidth * 0.6;
    el.scrollBy({ left: offset, behavior: "smooth" });
  };

  const onSelectCategory = (cat) => {
    setCategory((prev) => (prev === cat ? "All" : cat));
    // reset search optionally:
    // setInputValue('');
  };

  return (
    <div className="explore-page py-5">
      <div className="container explore-container">
        <div className="explore-hero card shadow-sm p-4 mb-4">
          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3">
            <div className="hero-text me-md-3">
              <h2 className="hero-title mb-1">Find delicious food near you</h2>
              <p className="hero-sub mb-0">Choose a category or search for your favorite dishes.</p>
            </div>

            <form
              className="search-form flex-grow-1"
              onSubmit={(e) => {
                e.preventDefault();
                setSearchText(inputValue.trim());
              }}
              role="search">
              <div className="input-group shadow-sm search-input">
                <span
                  className="input-group-text"
                  id="search-addon"
                  role="img"
                  aria-label="search">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="search"
                  className="form-control"
                  placeholder="Search dishes, restaurants or cuisine..."
                  aria-label="Search dishes"
                  aria-describedby="search-addon"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
                {inputValue && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary clear-btn"
                    aria-label="Clear search"
                    onClick={() => {
                      setInputValue("");
                      setSearchText("");
                    }}>
                    <i className="bi bi-x-lg"></i>
                  </button>
                )}
                <button
                  className="btn btn-primary search-btn"
                  type="submit"
                  aria-label="Search">
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* Category chips with scroll buttons */}
          <div className="chips-wrap mt-4">
            <button
              type="button"
              className="chip-nav left"
              aria-label="Scroll categories left"
              onClick={() => scrollChips("left")}>
              <i className="bi bi-chevron-left"></i>
            </button>

            <div
              className="chips"
              ref={chipsRef}
              role="tablist"
              aria-label="Food categories">
              {CATEGORIES.map((cat) => {
                const isActive = category === cat || (category === "All" && cat === "All");
                return (
                  <button
                    key={cat}
                    className={`chip ${isActive ? "active" : ""}`}
                    onClick={() => onSelectCategory(cat)}
                    role="tab"
                    aria-selected={isActive}>
                    {cat}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="chip-nav right"
              aria-label="Scroll categories right"
              onClick={() => scrollChips("right")}>
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Food results */}
        <section className="food-results">
          <FoodDisplay
            category={category}
            searchText={searchText}
          />
        </section>
      </div>
    </div>
  );
};

export default ExploreFood;

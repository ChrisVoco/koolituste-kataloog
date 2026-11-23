
import { useState } from "react";

import Header from "./components/Header";
import IntroSection from "./components/IntroSection";
import CategoryFilter from "./components/CategoryFilter";
import CourseList from "./components/CourseList";
import Footer from "./components/Footer";

import { courses } from "./data/courses";

function App() {
  const [activeCategory, setActiveCategory] =
    useState("Kõik");

  const categories = [
    "Kõik",
    "Programmeerimine",
    "Andmeanalüüs",
    "Disain"
  ];

  const filteredCourses =
    activeCategory === "Kõik"
      ? courses
      : courses.filter(
          (course) => course.category === activeCategory
        );

  return (
    <>
      <Header />

      <main className="main-content">
        <IntroSection />

        <section id="courses">
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          <CourseList courses={filteredCourses} />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;

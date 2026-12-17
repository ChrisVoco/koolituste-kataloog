
import { useState } from "react";

import Header from "./components/Header";
import IntroSection from "./components/IntroSection";
import CategoryFilter from "./components/CategoryFilter";
import CourseList from "./components/CourseList";
import PopularCourses from "./components/PopularCourses";
import Footer from "./components/Footer";

import courses from "./data/courses";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("Kõik");

  const categories = [
    ...new Set(courses.map((course) => course.category))
  ];

  const filteredCourses = courses.filter((course) => {
    return selectedCategory === "Kõik" ||
      course.category === selectedCategory;
  });

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <IntroSection />

        <PopularCourses
          courses={courses.filter((course) => course.popular).slice(0, 3)}
        />

        <section className="courses-section">
          <div className="section-heading" id="courses">
            <h2>Vaata koolitusi</h2>
          </div>

          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
          <CourseList courses={filteredCourses} />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

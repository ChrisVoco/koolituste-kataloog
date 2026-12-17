
import CourseCard from "./CourseCard";

function PopularCourses({ courses }) {
  return (
    <section className="popular-section" id="popular" aria-labelledby="popular-title">
      <div className="section-heading">
        <h2 id="popular-title">Populaarsed koolitused</h2>
      </div>
      <div className="courses-grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}
      </div>
    </section>
  );
}

export default PopularCourses;

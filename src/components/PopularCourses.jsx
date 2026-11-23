
import CourseCard from "./CourseCard";

function PopularCourses({ courses }) {
  return (
    <section className="popular-section">
      <div className="section-heading">
        <h2>Populaarsed koolitused</h2>
        <p>
          Vaata, milliseid koolitusi meie
          õppijad kõige rohkem valivad.
        </p>
      </div>

      <div className="course-grid">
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

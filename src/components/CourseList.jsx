
import CourseCard from "./CourseCard";

function CourseList({ courses }) {
  if (courses.length === 0) {
    return (
      <p className="empty-message">
        Selles kategoorias koolitusi ei ole.
      </p>
    );
  }

  return (
    <div className="course-grid">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
        />
      ))}
    </div>
  );
}

export default CourseList;


import CourseCard from "./CourseCard";

function CourseList({ courses }) {
  if (courses.length === 0) {
    return <p className="empty-message">Koolitusi ei leitud.</p>;
  }

  return (
    <div className="courses-grid">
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

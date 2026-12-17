
function CourseCard({ course }) {
  return (
    <article className="course-card">
      <span className="course-category">{course.category}</span>
      <h3>{course.name}</h3>
      <p>{course.description}</p>
      <div className="course-info">
        <span>Kestus: {course.duration}</span>
        <span>Hind: {course.price}</span>
        <span>Koolitaja: {course.trainer}</span>
      </div>
    </article>
  );
}

export default CourseCard;

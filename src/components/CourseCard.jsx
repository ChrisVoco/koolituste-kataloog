
function CourseCard({ course }) {
  return (
    <article className="course-card">
      <span className="course-category">
        {course.category}
      </span>

      <h3>{course.title}</h3>

      <p>{course.description}</p>
      
      <div className="course-info">
        <span>Maht: {course.duration}</span>
      </div>
    </article>
  );
}

export default CourseCard;

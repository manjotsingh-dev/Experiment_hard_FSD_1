// StudentList receives the array of students purely via props (no local fetching)
function StudentList({ students }) {
  return (
    <div className="panel">
      <h2>Student List</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Semester</th>
            <th>CGPA</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td>{s.semester}</td>
              <td>
                <span className={s.cgpa >= 8 ? 'badge good' : 'badge ok'}>{s.cgpa}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;

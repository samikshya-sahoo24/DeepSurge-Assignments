export default function StudentTable() {
  const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));

  if (!registeredUser) {
    return <p>No students registered yet.</p>;
  }

  return (
    <div>
      <h2>Registered Students</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{registeredUser.fullName}</td>
            <td>{registeredUser.email}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

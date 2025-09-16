import { useState } from "react";
import RegistrationForm from "./registrationform";
import LoginForm from "./LoginForm";
import StudentTable from "./StudentTable";

function App() {
  const [page, setPage] = useState("register"); // Start at registration

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {page === "register" && (
        <RegistrationForm onRegister={() => setPage("login")} />
      )}
      {page === "login" && <LoginForm onLogin={() => setPage("table")} />}
      {page === "table" && <StudentTable />}
    </div>
  );
}

export default App;

import {
  Routes,
  Route,
  Link
} from "react-router-dom";

import DepartmentsPage from "./pages/DepartmentsPage";
import EmployeesPage from "./pages/EmployeesPage";

function App() {
  return (
    <>
      <nav className="navbar">

  <h2 className="logo">
    Gestión Empresarial
  </h2>

  <div className="nav-links">

    <Link to="/">
      Departamentos
    </Link>

    <Link to="/employees">
      Empleados
    </Link>

  </div>

</nav>

      <Routes>
        <Route
          path="/"
          element={<DepartmentsPage />}
        />

        <Route
          path="/employees"
          element={<EmployeesPage />}
        />
      </Routes>
    </>
  );
}

export default App;
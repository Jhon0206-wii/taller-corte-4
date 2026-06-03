import { useEffect, useState } from "react";

import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../services/employeeService";

import { getDepartments } from "../services/departmentService";

import type { Department } from "../types/Department";

function EmployeesPage() {
  const [employees, setEmployees] = useState<any[]>([]);

  const [departments, setDepartments] = useState<Department[]>([]);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [nombre, setNombre] = useState("");

  const [puesto, setPuesto] = useState("");

  const [salario, setSalario] = useState("");

  const [departamentoId, setDepartamentoId] = useState("");

  const loadData = async () => {
    const employeeData = await getEmployees();

    const departmentData = await getDepartments();

    setEmployees(employeeData || []);

    setDepartments(departmentData || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombre || !puesto || !salario || !departamentoId) {
      alert("Complete todos los campos");
      return;
    }

    const employee = {
      nombre,
      puesto,
      salario: Number(salario),
      departamento_id: departamentoId,
    };

    if (editingId) {
      await updateEmployee(editingId, employee);
    } else {
      await createEmployee(employee);
    }

    setNombre("");
    setPuesto("");
    setSalario("");
    setDepartamentoId("");
    setEditingId(null);

    loadData();
  };

  const handleEdit = (employee: any) => {
    setEditingId(employee.id);

    setNombre(employee.nombre);

    setPuesto(employee.puesto);

    setSalario(employee.salario);

    setDepartamentoId(employee.departamento_id);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Eliminar empleado?")) return;

    await deleteEmployee(id);

    loadData();
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="page-title">Gestión de Empleados</h1>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <input
            placeholder="Puesto"
            value={puesto}
            onChange={(e) => setPuesto(e.target.value)}
          />

          <input
            type="number"
            placeholder="Salario"
            value={salario}
            onChange={(e) => setSalario(e.target.value)}
          />

          <select
            value={departamentoId}
            onChange={(e) => setDepartamentoId(e.target.value)}
          >
            <option value="">Seleccione</option>

            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.nombre}
              </option>
            ))}
          </select>

          <button type="submit">{editingId ? "Actualizar" : "Agregar"}</button>
        </form>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Puesto</th>
              <th>Salario</th>
              <th>Departamento</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.nombre}</td>

                <td>{employee.puesto}</td>

                <td>${employee.salario}</td>

                <td>{employee.departamentos?.nombre}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(employee)}
                  >
                    Editar
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(employee.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeesPage;

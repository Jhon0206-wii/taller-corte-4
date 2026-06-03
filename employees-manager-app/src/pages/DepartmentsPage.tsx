import { useEffect, useState } from "react";
import {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../services/departmentService";

import type { Department } from "../types/Department";

function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);

  const [nombre, setNombre] = useState("");
  const [ubicacion, setUbicacion] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  const loadDepartments = async () => {
    const data = await getDepartments();
    setDepartments(data || []);
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombre.trim()) {
      alert("Nombre requerido");
      return;
    }

    const department = {
      nombre,
      ubicacion,
    };

    if (editingId) {
      await updateDepartment(editingId, department);
    } else {
      await createDepartment(department);
    }

    setNombre("");
    setUbicacion("");
    setEditingId(null);

    loadDepartments();
  };

  const handleEdit = (department: Department) => {
    setEditingId(department.id!);

    setNombre(department.nombre);

    setUbicacion(department.ubicacion);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Eliminar departamento?")) {
      return;
    }

    await deleteDepartment(id);

    loadDepartments();
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="page-title">Gestión de Departamentos</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <input
            type="text"
            placeholder="Ubicación"
            value={ubicacion}
            onChange={(e) => setUbicacion(e.target.value)}
          />

          <button type="submit">{editingId ? "Actualizar" : "Agregar"}</button>
        </form>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Ubicación</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {departments.map((department) => (
              <tr key={department.id}>
                <td>{department.nombre}</td>

                <td>{department.ubicacion}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(department)}
                  >
                    Editar
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(department.id!)}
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

export default DepartmentsPage;

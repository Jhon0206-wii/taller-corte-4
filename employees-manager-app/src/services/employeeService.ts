import { supabase } from "../supabase/client";
import type { Employee } from "../types/Employee";

export const getEmployees = async () => {
  const { data, error } = await supabase
    .from("empleados")
    .select(`
      *,
      departamentos(nombre)
    `);

  if (error) throw error;

  return data;
};

export const createEmployee = async (
  employee: Employee
) => {
  const { error } = await supabase
    .from("empleados")
    .insert([employee]);

  if (error) throw error;
};

export const updateEmployee = async (
  id: string,
  employee: Employee
) => {
  const { error } = await supabase
    .from("empleados")
    .update(employee)
    .eq("id", id);

  if (error) throw error;
};

export const deleteEmployee = async (
  id: string
) => {
  const { error } = await supabase
    .from("empleados")
    .delete()
    .eq("id", id);

  if (error) throw error;
};
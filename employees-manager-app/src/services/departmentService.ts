import { supabase } from "../supabase/client";
import type { Department } from "../types/Department";

export const getDepartments = async () => {
  const { data, error } = await supabase
    .from("departamentos")
    .select("*");

  if (error) {
    console.error(error);
    return [];
  }

  return data;
};

export const createDepartment = async (
    department: Department 
) => {
    const { error } = await supabase
    .from("departamentos")
    .insert([department]);

    if (error) throw error;
};

export const updateDepartment = async (
  id: string,
  department: Department
) => {
  const { error } = await supabase
    .from("departamentos")
    .update(department)
    .eq("id", id);

  if (error) throw error;
};

export const deleteDepartment = async (
  id: string
) => {
  const { error } = await supabase
    .from("departamentos")
    .delete()
    .eq("id", id);

  if (error) throw error;
};
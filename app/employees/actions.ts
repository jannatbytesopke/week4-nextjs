"use server";

import { createEmployee, updateEmployee, deleteEmployee } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function s(v: FormDataEntryValue | null) {
  return typeof v === "string" ? v.trim() : "";
}

export async function createEmployeeAction(formData: FormData) {
  const firstName = s(formData.get("firstName"));
  const lastName = s(formData.get("lastName"));
  const email = s(formData.get("email"));
  const position = s(formData.get("position"));

  if (!firstName || !lastName || !email || !position) {
    throw new Error("All fields are required.");
  }

  const emp = createEmployee({ firstName, lastName, email, position });

  revalidatePath("/employees");
  redirect(`/employees/${emp.id}`);
}

export async function updateEmployeeAction(id: number, formData: FormData) {
  const firstName = s(formData.get("firstName"));
  const lastName = s(formData.get("lastName"));
  const email = s(formData.get("email"));
  const position = s(formData.get("position"));

  if (!firstName || !lastName || !email || !position) {
    throw new Error("All fields are required.");
  }

  updateEmployee(id, { firstName, lastName, email, position });

  revalidatePath("/employees");
  revalidatePath(`/employees/${id}`);
  redirect(`/employees/${id}`);
}

export async function deleteEmployeeAction(id: number) {
  deleteEmployee(id);

  revalidatePath("/employees");
  redirect("/employees");
}
import Link from "next/link";
import { listEmployees } from "@/lib/db";
import EmployeeTable from "./employee-table";


type SP = { q?: string };

export default async function EmployeesPage({
  searchParams,
}: {
  searchParams?: SP | Promise<SP>;
}) {
  // ✅ Works if searchParams is normal object OR Promise
  const sp = await Promise.resolve(searchParams);
  const q = sp?.q ?? "";

  const employees = listEmployees(q);

  return (
    <main className="p-10">
      <h1 className="text-3xl font-semibold mb-4">Employee List</h1>

      <form className="mb-4">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search employees..."
          className="border px-3 py-2 rounded w-full max-w-md"
        />
      </form>

      <EmployeeTable employees={employees} />
    </main>
  );
}
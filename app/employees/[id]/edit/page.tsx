import Link from "next/link";
import { notFound } from "next/navigation";
import { getEmployee } from "@/lib/db";
import EditEmployeeForm from "./EditEmployeeForm";



type Params = { id: string };

export default async function EditEmployeePage({
  params,
}: {
  params: Params | Promise<Params>;
}) {
  const p = await Promise.resolve(params);
  const id = Number(p.id);

  if (!Number.isFinite(id)) notFound();

  const employee = getEmployee(id);
  if (!employee) notFound();

  return (
    <main className="p-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit Employee</h1>
        <Link href={`/employees/${id}`} className="underline">
          Cancel
        </Link>
      </div>

      {/* ✅ Week 4: Client Component handles the mutation using fetch() */}
      <EditEmployeeForm employee={employee} />
    </main>
  );
}

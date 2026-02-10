import Link from "next/link";
import { notFound } from "next/navigation";
import { getEmployee } from "@/lib/db";
import { deleteEmployeeAction } from "../actions";

type Params = {
  id: string;
};

export default async function EmployeeDetails({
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
      <h1 className="text-3xl font-bold">Employee Details</h1>

      <div className="space-y-2">
        <p>
          <strong>Name:</strong> {employee.firstName} {employee.lastName}
        </p>
        <p>
          <strong>Email:</strong> {employee.email}
        </p>
        <p>
          <strong>Position:</strong> {employee.position}
        </p>
      </div>

      <div className="flex gap-4 pt-4">
        <Link
          href={`/employees/${employee.id}/edit`}
          className="border px-4 py-2 rounded"
        >
          Edit
      
        </Link>

        <Link href="/employees" className="border px-4 py-2 rounded">
          ← Back to list
        </Link>

        {/* ✅ Delete works via Server Action (NO onClick in Server Component) */}
        <form
          action={async () => {
            "use server";
            await deleteEmployeeAction(employee.id);
          }}
        >
          <button type="submit" className="border px-4 py-2 rounded">
            🗑️ Delete
          </button>
        </form>
      </div>
    </main>
  );
}
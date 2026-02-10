import Link from "next/link";
import { createEmployeeAction } from "../actions";

export default function NewEmployeePage() {
  return (
    <main className="p-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Create Employee</h1>
        <Link href="/employees" className="underline">
          Back
        </Link>
      </div>

      <form action={createEmployeeAction} className="space-y-4 max-w-md">
        <input name="firstName" placeholder="First Name" className="border p-2 w-full" required />
        <input name="lastName" placeholder="Last Name" className="border p-2 w-full" required />
        <input name="email" placeholder="Email" className="border p-2 w-full" required />
        <input name="position" placeholder="Position" className="border p-2 w-full" required />

        <button className="border px-4 py-2">Create</button>
      </form>
    </main>
  );
}
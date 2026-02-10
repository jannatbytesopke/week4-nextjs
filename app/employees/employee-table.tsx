import type { Employee } from "@/lib/db";


export default function EmployeeTable({ employees }: { employees: Employee[] }) {
  if (employees.length === 0) return <p>No employees found.</p>;

  return (
    <div className="overflow-x-auto border rounded">
      <table className="w-full text-sm">
        <thead>
          <tr>
            <th className="text-left p-3">Name</th>
            <th className="text-left p-3">Email</th>
            <th className="text-left p-3">Position</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.id} className="border-t">
              <td className="p-3">
             <a href={`/employees/${e.id}`} className="text-blue-600 underline">
               {e.firstName} {e.lastName}
                </a>
                </td>
              <td className="p-3">{e.email}</td>
              <td className="p-3">{e.position}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Employee } from "@/lib/db";

export default function EditEmployeeForm({ employee }: { employee: Employee }) {
  const router = useRouter();

  const [firstName, setFirstName] = useState(employee.firstName);
  const [lastName, setLastName] = useState(employee.lastName);
  const [email, setEmail] = useState(employee.email);
  const [position, setPosition] = useState(employee.position);
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const res = await fetch(`/api/employees/${employee.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName, email, position }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data?.error ?? "Update failed");
      return;
    }

    router.push(`/employees/${employee.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-md">
      {error ? <p className="text-red-600">{error}</p> : null}

      <input
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        className="border p-2 w-full"
        placeholder="First Name"
        required
      />

      <input
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        className="border p-2 w-full"
        placeholder="Last Name"
        required
      />

      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 w-full"
        placeholder="Email"
        required
      />

      <input
        value={position}
        onChange={(e) => setPosition(e.target.value)}
        className="border p-2 w-full"
        placeholder="Position"
        required
      />

      <button type="submit" className="border px-4 py-2">
        Update
      </button>
    </form>
  );
}

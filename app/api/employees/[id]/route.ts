import { NextRequest, NextResponse } from "next/server";
import { deleteEmployee, getEmployee, updateEmployee } from "@/lib/db";

function s(v: unknown) {
  return typeof v === "string" ? v.trim() : "";
}

type Ctx = { params: { id: string } };

// PUT /api/employees/:id
export async function PUT(req: NextRequest, { params }: Ctx) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const existing = getEmployee(id);
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const body = await req.json();
    const firstName = s(body.firstName);
    const lastName = s(body.lastName);
    const email = s(body.email);
    const position = s(body.position);

    if (!firstName || !lastName || !email || !position) {
      return NextResponse.json(
        { error: "firstName, lastName, email, position are required" },
        { status: 400 }
      );
    }

    const employee = updateEmployee(id, { firstName, lastName, email, position });
    return NextResponse.json({ employee }, { status: 200 });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? "Invalid request" },
      { status: 500 }
    );
  }
}

// DELETE /api/employees/:id
export function DELETE(_req: NextRequest, { params }: Ctx) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const existing = getEmployee(id);
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  deleteEmployee(id);
  return NextResponse.json({ ok: true }, { status: 200 });
}

import { NextRequest, NextResponse } from "next/server";
import { createEmployee, listEmployees } from "@/lib/db";

function s(v: unknown) {
  return typeof v === "string" ? v.trim() : "";
}

// GET /api/employees?q=...
export function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q") ?? "";
  const employees = listEmployees(q);
  return NextResponse.json({ employees }, { status: 200 });
}

// POST /api/employees
export async function POST(req: NextRequest) {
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

    const employee = createEmployee({ firstName, lastName, email, position });
    return NextResponse.json({ employee }, { status: 201 });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? "Invalid request" },
      { status: 500 }
    );
  }
}

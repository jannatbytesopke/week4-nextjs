import Database from "better-sqlite3";
import "server-only";

export type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  position: string;
};

export type EmployeeInput = Omit<Employee, "id">;

const db = new Database("employees.db");

db.prepare(`
  CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    position TEXT NOT NULL
  )
`).run();

export function listEmployees(search?: string): Employee[] {
  const s = search?.trim();

  // No search => return everything
  if (!s) {
    return db
      .prepare(
        `
        SELECT id, firstName, lastName, email, position
        FROM employees
        ORDER BY id DESC
      `
      )
      .all() as Employee[];
  }

  // Split into words so "Nabil Khan" works
  const parts = s.split(/\s+/).filter(Boolean);

  // Two words: match firstName + lastName (also allow reverse order)
  if (parts.length >= 2) {
    const a = `%${parts[0]}%`;
    const b = `%${parts[1]}%`;

    return db
      .prepare(
        `
        SELECT id, firstName, lastName, email, position
        FROM employees
        WHERE (firstName LIKE ? AND lastName LIKE ?)
           OR (firstName LIKE ? AND lastName LIKE ?)
           OR email LIKE ?
           OR position LIKE ?
        ORDER BY id DESC
      `
      )
      .all(a, b, b, a, `%${s}%`, `%${s}%`) as Employee[];
  }

  // Single word: match any field
  const q = `%${s}%`;
  return db
    .prepare(
      `
      SELECT id, firstName, lastName, email, position
      FROM employees
      WHERE firstName LIKE ? OR lastName LIKE ? OR email LIKE ? OR position LIKE ?
      ORDER BY id DESC
    `
    )
    .all(q, q, q, q) as Employee[];
}

export function getEmployee(id: number): Employee | null {
  const row = db
    .prepare(
      `
      SELECT id, firstName, lastName, email, position
      FROM employees
      WHERE id = ?
    `
    )
    .get(id) as Employee | undefined;

  return row ?? null;
}

export function createEmployee(input: EmployeeInput): Employee {
  const result = db
    .prepare(
      `
      INSERT INTO employees (firstName, lastName, email, position)
      VALUES (@firstName, @lastName, @email, @position)
    `
    )
    .run(input);

  return getEmployee(Number(result.lastInsertRowid))!;
}

export function updateEmployee(id: number, input: EmployeeInput): Employee {
  db.prepare(
    `
    UPDATE employees
    SET firstName = @firstName,
        lastName  = @lastName,
        email     = @email,
        position  = @position
    WHERE id = @id
  `
  ).run({ ...input, id });

  return getEmployee(id)!;
}

export function deleteEmployee(id: number): void {
  db.prepare(`DELETE FROM employees WHERE id = ?`).run(id);
}
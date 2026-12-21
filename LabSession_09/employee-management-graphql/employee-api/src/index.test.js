import { expect, test } from "bun:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Use a temporary database so the test never touches db.json
process.env.DB_FILE = join(mkdtempSync(join(tmpdir(), "employees-")), "db.json");
writeFileSync(process.env.DB_FILE, '{"employees":[]}');
const { default: server } = await import("./index.js");

const gql = async (query, variables) => {
  const response = await server.fetch(
    new Request("http://localhost/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
    }),
  );
  return response.json();
};

test("add, update and delete an employee", async () => {
  const added = await gql(
    `mutation { addEmployee(firstName: "A", lastName: "B", email: "a@b.c") { id } }`,
  );
  const { id } = added.data.addEmployee;

  await gql(
    `mutation ($id: ID!) { updateEmployee(id: $id, firstName: "Z", lastName: "B", email: "a@b.c") { id } }`,
    { id },
  );
  const list = await gql(`{ employees { id firstName } }`);
  expect(list.data.employees).toEqual([{ id, firstName: "Z" }]);

  await gql(`mutation ($id: ID!) { deleteEmployee(id: $id) { id } }`, { id });
  expect((await gql(`{ employees { id } }`)).data.employees).toEqual([]);
});

test("reports an unknown id", async () => {
  const result = await gql(`mutation { deleteEmployee(id: "nope") { id } }`);
  expect(result.errors[0].message).toBe("Employee nope not found");
});

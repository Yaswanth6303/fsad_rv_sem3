import { readFileSync, writeFileSync } from 'fs';
import { createSchema, createYoga } from 'graphql-yoga';

const DB_FILE = './db/db.json';

function readDb() {
  return JSON.parse(readFileSync(DB_FILE, 'utf8'));
}

function writeDb(db) {
  writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

// GraphQL schema
const typeDefs = `
  type Employee {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
  }

  type Query {
    employees: [Employee!]!
    employee(id: ID!): Employee
  }

  type Mutation {
    addEmployee(firstName: String!, lastName: String!, email: String!): Employee!
    updateEmployee(id: ID!, firstName: String!, lastName: String!, email: String!): Employee!
    deleteEmployee(id: ID!): Employee!
  }
`;

// Resolvers
const resolvers = {
  Query: {
    employees: () => {
      return readDb().employees;
    },

    employee: (_, { id }) => {
      return readDb().employees.find((emp) => emp.id === id);
    },
  },

  Mutation: {
    // CREATE
    addEmployee: (_, args) => {
      const db = readDb();

      const employee = {
        id: crypto.randomUUID(),
        ...args,
      };

      db.employees.push(employee);
      writeDb(db);

      return employee;
    },

    // UPDATE
    updateEmployee: (_, args) => {
      const db = readDb();

      const index = db.employees.findIndex((emp) => emp.id === args.id);

      if (index === -1) {
        throw new Error('Employee not found');
      }

      db.employees[index] = args;
      writeDb(db);

      return args;
    },

    // DELETE
    deleteEmployee: (_, { id }) => {
      const db = readDb();

      const index = db.employees.findIndex((emp) => emp.id === id);

      if (index === -1) {
        throw new Error('Employee not found');
      }

      const deleted = db.employees.splice(index, 1)[0];

      writeDb(db);

      return deleted;
    },
  },
};

// Start GraphQL server
const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
});

export default {
  port: 4000,
  fetch: yoga.fetch,
};

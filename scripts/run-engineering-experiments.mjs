import fs from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
const rows = Array.from({ length: 1000 }, (_, index) => ({ id: index + 1, email: index === 900 ? '' : `person${index + 1}@example.test` }));
const exactInvalid = rows.filter(row => !row.email).length;
const sample = rows.slice(0, 100);
const sampleInvalid = sample.filter(row => !row.email).length;
const db = new PGlite();
try {
  await db.exec('CREATE TABLE orders(id integer PRIMARY KEY, amount integer NOT NULL); CREATE TABLE lines(id integer PRIMARY KEY, order_id integer REFERENCES orders(id)); INSERT INTO orders VALUES(1,100),(2,50); INSERT INTO lines VALUES(1,1),(2,1),(3,2);');
  const naive = await db.query('SELECT SUM(o.amount)::integer AS total FROM orders o JOIN lines l ON l.order_id = o.id');
  const correct = await db.query('SELECT SUM(o.amount)::integer AS total FROM orders o WHERE EXISTS (SELECT 1 FROM lines l WHERE l.order_id = o.id)');
  const version = await db.query('SELECT version() AS version');
  const results = { executedAt: new Date().toISOString(), node: process.version, engine: version.rows[0].version, classification: 'Executed deterministic synthetic experiments; not performance benchmarks or peer-reviewed research', profiling: { population: rows.length, invalid: exactInvalid, sampled: sample.length, sampleInvalid, rule: 'email must be nonempty', selection: 'First 100 rows; deliberately nonrandom', plantedInvalidId: 901 }, sql: { orders: [{ id: 1, amount: 100 }, { id: 2, amount: 50 }], lines: [{ id: 1, order_id: 1 }, { id: 2, order_id: 1 }, { id: 3, order_id: 2 }], naiveTotal: naive.rows[0].total, correctTotal: correct.rows[0].total } };
  if (exactInvalid !== 1 || sampleInvalid !== 0 || results.sql.naiveTotal !== 250 || results.sql.correctTotal !== 150) throw Error('Experiment result differs from the explicit fixture expectations.');
  fs.mkdirSync('data/research', { recursive: true });
  fs.writeFileSync('data/research/verified-experiments.json', JSON.stringify(results, null, 2) + '\n');
  console.log(JSON.stringify(results, null, 2));
} finally { await db.close(); }

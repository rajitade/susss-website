// Minimal file-backed JSON store. No database server to install —
// good enough for a single-school site with modest traffic.
// Swap this module out for a real DB (Postgres/Mongo) later without
// touching the route files, as long as the same function signatures
// are kept.

const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "data");

function filePath(name) {
  return path.join(DATA_DIR, `${name}.json`);
}

function readAll(name) {
  const file = filePath(name);
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, "utf-8").trim();
  return raw ? JSON.parse(raw) : [];
}

function writeAll(name, items) {
  fs.writeFileSync(filePath(name), JSON.stringify(items, null, 2));
}

function insert(name, item) {
  const items = readAll(name);
  const record = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, ...item };
  items.unshift(record);
  writeAll(name, items);
  return record;
}

function remove(name, id) {
  const items = readAll(name).filter((i) => i.id !== id);
  writeAll(name, items);
  return items;
}

module.exports = { readAll, writeAll, insert, remove };

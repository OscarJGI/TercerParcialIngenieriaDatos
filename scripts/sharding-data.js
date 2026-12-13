const db = db.getSiblingDB("farmabajio");
const sucursales = ["Aguascalientes", "Zacatecas", "Jalisco"];
const docs = [];
for (let i = 1; i <= 50000; i++) docs.push({
  folio: "V-" + String(i).padStart(6, "0"),
  sucursal: sucursales[i % 3],
  fecha: new Date(2026, 0, 1 + (i % 365)),
  cliente: "Cliente " + (i % 500),
  total: 100 + (i % 900)
});
db.ventas.deleteMany({});
var r = db.ventas.insertMany(docs, { ordered: false });
print("Total: " + db.ventas.countDocuments());

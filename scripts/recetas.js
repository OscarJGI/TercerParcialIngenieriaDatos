const db = db.getSiblingDB("farmabajio");

db.recetas.drop();
db.createCollection("recetas", {
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["paciente", "medico", "fecha", "sucursal", "medicamentos"],
    properties: {
      paciente: { bsonType: "object", required: ["id", "nombre"] },
      medico: { bsonType: "object", required: ["id", "nombre"] },
      fecha: { bsonType: "date" },
      sucursal: { enum: ["Aguascalientes", "Zacatecas", "Jalisco"] },
      medicamentos: { bsonType: "array", minItems: 1,
        items: { bsonType: "object", required: ["nombre", "dosis"] } }
    }
  } },
  validationAction: "error"
});

try {
  db.recetas.insertOne({
    medico: { id: "MED-01", nombre: "Dr. Luis Pérez" },
    fecha: new Date(), sucursal: "Jalisco",
    medicamentos: [{ nombre: "Paracetamol", dosis: "500 mg" }]
  });
} catch (e) { print("Sin paciente -> " + e.code + " " + e.message.split("\n")[0]); }

try {
  db.recetas.insertOne({
    paciente: { id: "PAC-001", nombre: "Ana Ruiz" },
    medico: { id: "MED-01", nombre: "Dr. Luis Pérez" },
    fecha: new Date(), sucursal: "Jalisco",
    medicamentos: []
  });
} catch (e) { print("Sin medicamentos -> " + e.code + " " + e.message.split("\n")[0]); }

var docs = [];
for (var i = 1; i <= 10000; i++) docs.push({
  paciente: { id: "PAC-" + ((i % 500) + 1), nombre: "Paciente " + ((i % 500) + 1) },
  medico: { id: "MED-" + ((i % 20) + 1), nombre: "Dr. " + ((i % 20) + 1) },
  fecha: new Date(2026, 0, 1 + (i % 365)),
  sucursal: ["Aguascalientes", "Zacatecas", "Jalisco"][i % 3],
  medicamentos: [{ nombre: "Paracetamol", dosis: "500 mg" }]
});
var r = db.recetas.insertMany(docs);
print("Total: " + db.recetas.countDocuments());
printjson(db.recetas.findOne());

var q = { "paciente.id": "PAC-123" };
var etapa = function(e) { var p = e.queryPlanner.winningPlan; while (p.inputStage) p = p.inputStage; return p.stage; };
var antes = db.recetas.find(q).explain("executionStats");
printjson({ antes: { etapa: etapa(antes), revisados: antes.executionStats.totalDocsExamined, ms: antes.executionStats.executionTimeMillis } });

db.recetas.createIndex({ "paciente.id": 1 });
var despues = db.recetas.find(q).explain("executionStats");
printjson({ despues: { etapa: etapa(despues), revisados: despues.executionStats.totalDocsExamined, ms: despues.executionStats.executionTimeMillis } });
printjson(db.recetas.getIndexes());

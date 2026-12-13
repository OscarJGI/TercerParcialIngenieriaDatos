const db = db.getSiblingDB("farmabajio");
db.recetas.drop();
var r = db.recetas.insertMany([
  {
    paciente: { id: "PAC-001", nombre: "Ana Ruiz" },
    medico: { id: "MED-01", nombre: "Dr. Luis Pérez" },
    fecha: new Date("2026-03-15"), sucursal: "Aguascalientes",
    medicamentos: [{ nombre: "Paracetamol", dosis: "500 mg" }]
  },
  {
    paciente: { id: "PAC-002", nombre: "Luis Gómez" },
    medico: { id: "MED-02", nombre: "Dra. María Díaz" },
    fecha: new Date("2026-03-16"), sucursal: "Zacatecas",
    medicamentos: [{ nombre: "Omeprazol", dosis: "20 mg" }]
  },
  {
    paciente: { id: "PAC-003", nombre: "Sofía Torres" },
    medico: { id: "MED-01", nombre: "Dr. Luis Pérez" },
    fecha: new Date("2026-03-17"), sucursal: "Jalisco",
    medicamentos: [{ nombre: "Ibuprofeno", dosis: "400 mg" }]
  }
]);
print("Recetas: " + db.recetas.countDocuments());

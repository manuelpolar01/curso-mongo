// src/config/db/connect.config.js
import mongoose from "mongoose";
import dns from "dns";

// Forzar DNS para evitar problemas con SRV
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// Switch: true = Atlas, false = Local
const USE_ATLAS = true; // Cambiar a false para local

// URLs de conexión
const LOCAL_URI = "mongodb://127.0.0.1:27017/tablas";
const ATLAS_URI = "mongodb+srv://elcordobesloco_db_user:srdZyKoZrCRDBVGR@manuel02.bdtjtlt.mongodb.net/cursos";

/**
 * Conecta a MongoDB según el switch
 */
export const startMongoDB = async () => {
  try {
    const uri = USE_ATLAS ? ATLAS_URI : LOCAL_URI;

    // Desconectar si hay conexión previa
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      console.log("Desconectado de MongoDB previo");
    }

    await mongoose.connect(uri);
    console.log(`MongoDB ${USE_ATLAS ? "Atlas" : "Local"} conectado`);
  } catch (error) {
    console.error(`Error conectando a MongoDB ${USE_ATLAS ? "Atlas" : "Local"}:`, error.message);
    process.exit(1); // Sale si falla la conexión
  }
};

/**
 * Desconecta de MongoDB
 */
export const disconnectMongoDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    console.log("MongoDB desconectado");
  }
};
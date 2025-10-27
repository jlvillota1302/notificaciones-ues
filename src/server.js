/**
 * Servidor Express que implementa un sistema de notificaciones para estudiantes.
 * 
 * Este servidor combina dos patrones de diseño:
 * - Observer Pattern: Los estudiantes se registran para recibir notificaciones del curso
 * - Strategy Pattern: Cada estudiante elige su estrategia preferida de notificación
 * 
 * @module server
 * @author José Luis Villota
 */

import express from "express";
import Subject from "./observer/Subject.js";
import StudentObserver from "./observer/StudentObserver.js";
import EmailStrategy from "./strategy/EmailStrategy.js";
import SMSStrategy from "./strategy/SMSStrategy.js";
import AppStrategy from "./strategy/AppStrategy.js";

// Crear aplicación Express
const app = express();

// Middleware para parsear JSON en las peticiones
app.use(express.json());

/**
 * Instancia principal del Subject (curso).
 * Representa el sujeto observable que notifica a los estudiantes.
 */
const course = new Subject();

/**
 * Endpoint POST para registrar un nuevo estudiante.
 * 
 * Registra un estudiante en el curso con su estrategia de notificación preferida.
 * 
 * @route POST /api/students
 * @param {Object} req.body - Cuerpo de la petición
 * @param {string} req.body.name - Nombre del estudiante
 * @param {string} req.body.strategy - Estrategia de notificación ("email", "sms", o "app")
 * @returns {Object} Mensaje de confirmación del registro
 * @throws {400} Si la estrategia proporcionada no es válida
 * 
 * @example
 * POST /api/students
 * Body: { "name": "Juan Pérez", "strategy": "email" }
 */
app.post("/api/students", (req, res) => {
    const { name, strategy } = req.body;

    // Crear la instancia de estrategia según la opción seleccionada
    let strategyInstance;
    switch (strategy) {
        case "email":
            strategyInstance = new EmailStrategy();
            break;
        case "sms":
            strategyInstance = new SMSStrategy();
            break;
        case "app":
            strategyInstance = new AppStrategy();
            break;
        default:
            // Si la estrategia no es válida, devolver error 400
            return res.status(400).json({ message: "Estrategia inválida. Use: email, sms o app" });
    }

    // Crear el observador (estudiante) con su estrategia asignada
    const student = new StudentObserver(name, strategyInstance);
    
    // Registrar el estudiante en el curso (attach en el patrón Observer)
    course.attach(student);

    // Responder con confirmación
    res.json({ 
        message: `Estudiante ${name} registrado con éxito con estrategia ${strategy}.` 
    });
});

/**
 * Endpoint POST para enviar notificaciones a todos los estudiantes.
 * 
 * Envía un mensaje a todos los estudiantes registrados en el curso.
 * Utiliza el patrón Observer para notificar a todos los observadores.
 * 
 * @route POST /api/notify
 * @param {Object} req.body - Cuerpo de la petición
 * @param {string} req.body.message - Mensaje a enviar a todos los estudiantes
 * @returns {Object} Mensaje de confirmación del envío
 * 
 * @example
 * POST /api/notify
 * Body: { "message": "Nueva tarea disponible en el Aula Virtual" }
 */
app.post("/api/notify", (req, res) => {
    const { message } = req.body;
    
    // Actualizar el estado del curso y notificar a todos los estudiantes
    // Esto activa el patrón Observer automáticamente
    course.setState(message);
    
    // Responder con confirmación
    res.json({ 
        message: "Notificación enviada a todos los estudiantes." 
    });
});

// Puerto en el que escucha el servidor
const PORT = 3000;

// Iniciar el servidor y mostrar mensaje en consola
app.listen(PORT, () => {
    console.log(`Servidor en ejecución en http://localhost:${PORT}`);
    console.log(`Endpoints disponibles:`);
    console.log(`POST http://localhost:${PORT}/api/students`);
    console.log(`POST http://localhost:${PORT}/api/notify`);
});

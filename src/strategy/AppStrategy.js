import NotificationStrategy from "./NotificationStrategy.js";

/**
 * Estrategia concreta para enviar notificaciones push a través de la aplicación móvil.
 * Implementa el patrón Strategy, específicamente para notificaciones in-app.
 * 
 * @class AppStrategy
 * @extends NotificationStrategy
 * @author José Luis Villota
 */
class AppStrategy extends NotificationStrategy {
    /**
     * Envía una notificación al estudiante a través de la aplicación móvil.
     * Simula el envío mostrando un mensaje en consola.
     * 
     * @param {string} studentName - Nombre del estudiante destinatario
     * @param {string} message - Contenido del mensaje a enviar
     */
    sendNotification(studentName, message) {
        console.log(`Notificación en app para ${studentName}: "${message}"`);
    }
}

export default AppStrategy;

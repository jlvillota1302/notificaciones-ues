import NotificationStrategy from "./NotificationStrategy.js";

/**
 * Estrategia concreta para enviar notificaciones por SMS (mensaje de texto).
 * Implementa el patrón Strategy, específicamente para el canal de SMS.
 * 
 * @class SMSStrategy
 * @extends NotificationStrategy
 * @author José Luis Villota
 */
class SMSStrategy extends NotificationStrategy {
    /**
     * Envía una notificación al estudiante por SMS.
     * Simula el envío mostrando un mensaje en consola.
     * 
     * @param {string} studentName - Nombre del estudiante destinatario
     * @param {string} message - Contenido del mensaje a enviar
     */
    sendNotification(studentName, message) {
        console.log(`SMS enviado a ${studentName}: "${message}"`);
    }
}

export default SMSStrategy;

import NotificationStrategy from "./NotificationStrategy.js";

/**
 * Estrategia concreta para enviar notificaciones por correo electrónico.
 * Implementa el patrón Strategy, específicamente para el canal de email.
 * 
 * @class EmailStrategy
 * @extends NotificationStrategy
 * @author José Luis Villota
 */
class EmailStrategy extends NotificationStrategy {
    /**
     * Envía una notificación al estudiante por correo electrónico.
     * Simula el envío mostrando un mensaje en consola.
     * 
     * @param {string} studentName - Nombre del estudiante destinatario
     * @param {string} message - Contenido del mensaje a enviar
     */
    sendNotification(studentName, message) {
        console.log(`Email enviado a ${studentName}: "${message}"`);
    }
}

export default EmailStrategy;

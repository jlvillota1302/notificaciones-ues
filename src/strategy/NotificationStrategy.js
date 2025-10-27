/**
 * Clase abstracta que define el contrato para las estrategias de notificación.
 * Esta clase implementa el patrón Strategy, permitiendo diferentes formas
 * de enviar notificaciones (Email, SMS, App móvil).
 * 
 * @abstract
 * @class NotificationStrategy
 * @author José Luis Villota
 */
class NotificationStrategy {
    /**
     * Método abstracto que debe ser implementado por las subclases.
     * Envía una notificación a un estudiante con un mensaje específico.
     * 
     * @abstract
     * @param {string} studentName - Nombre del estudiante que recibirá la notificación
     * @param {string} message - Contenido del mensaje a enviar
     * @throws {Error} Si el método no es implementado por una subclase
     */
    sendNotification(studentName, message) {
        throw new Error("El método sendNotification() debe ser implementado por una subclase.");
    }
}

export default NotificationStrategy;

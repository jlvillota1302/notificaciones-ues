/**
 * Clase que implementa el rol de Observer en el patrón Observer.
 * Representa un estudiante que está registrado para recibir notificaciones
 * del curso (Subject).
 * 
 * Cada observador tiene una estrategia de notificación asociada que determina
 * cómo recibirá los mensajes (por email, SMS, o app móvil).
 * 
 * @class StudentObserver
 * @author José Luis Villota
 */
class StudentObserver {
    /**
     * Constructor que crea un nuevo observador (estudiante).
     * 
     * @param {string} name - Nombre del estudiante
     * @param {NotificationStrategy} strategy - Estrategia de notificación a utilizar
     */
    constructor(name, strategy) {
        /** @type {string} Nombre del estudiante */
        this.name = name;
        
        /** @type {NotificationStrategy} Estrategia para enviar notificaciones */
        this.strategy = strategy;
    }

    /**
     * Método llamado por el Subject cuando hay una actualización.
     * Delega el envío de la notificación a la estrategia configurada.
     * 
     * @param {string} message - Mensaje de notificación a enviar
     */
    update(message) {
        this.strategy.sendNotification(this.name, message);
    }
}

export default StudentObserver;

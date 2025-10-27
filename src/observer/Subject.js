/**
 * Clase que implementa el patrón Observer.
 * Representa el Sujeto Observable que mantiene una lista de observadores
 * y los notifica cuando su estado cambia.
 * 
 * En este contexto, representa un curso que notifica a los estudiantes
 * registrados cuando hay una actualización (nueva tarea, anuncio, etc.).
 * 
 * @class Subject
 * @author José Luis Villota
 */
class Subject {
    /**
     * Constructor que inicializa el sujeto observable.
     * Crea un array vacío para almacenar los observadores y establece
     * el estado inicial como null.
     */
    constructor() {
        /** @type {Array} Lista de observadores registrados */
        this.observers = [];
        
        /** @type {string|null} Estado actual del sujeto (mensaje de notificación) */
        this.state = null;
    }

    /**
     * Registra un nuevo observador para recibir notificaciones.
     * 
     * @param {Object} observer - Observador a registrar (debe tener método update)
     */
    attach(observer) {
        this.observers.push(observer);
    }

    /**
     * Notifica a todos los observadores registrados sobre el cambio de estado.
     * Itera sobre la lista de observadores y llama a su método update.
     */
    notify() {
        console.log("\n🔔 Notificando a los estudiantes...");
        this.observers.forEach(observer => observer.update(this.state));
    }

    /**
     * Actualiza el estado del sujeto y notifica automáticamente a todos los observadores.
     * 
     * @param {string} newState - Nuevo estado/mensaje a establecer
     */
    setState(newState) {
        this.state = newState;
        this.notify();
    }
}

export default Subject;

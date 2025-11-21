import { Reserva, Sala, Edificio, Participante, Sancion, Turno } from '../types';

const API_URL = 'http://localhost:5000/api';

async function fetchJson(endpoint: string, options: RequestInit = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options
    });
    
    const data = await response.json();
    
    if (!response.ok) {
        throw new Error(data.message || 'Error en la petición');
    }
    return data;
}

export const api = {
    login: (email: string): Promise<Participante> => 
        fetchJson('/login', { method: 'POST', body: JSON.stringify({ email }) }),

    getEdificios: (): Promise<Edificio[]> => fetchJson('/edificios'),
    getSalas: (): Promise<Sala[]> => fetchJson('/salas'),
    getTurnos: (): Promise<Turno[]> => fetchJson('/turnos'),
    
    getReservas: (ci?: string): Promise<Reserva[]> => 
        fetchJson(ci ? `/reservas?ci=${ci}` : '/reservas'),
    
    createReserva: (reserva: any) => 
        fetchJson('/reservas', { method: 'POST', body: JSON.stringify(reserva) })
            .then(() => ({ success: true, message: 'Reserva creada' })),
            // Errors are caught by the caller via the fetchJson throw

    getParticipantes: (): Promise<Participante[]> => fetchJson('/participantes'),
    
    getSanciones: (): Promise<Sancion[]> => fetchJson('/sanciones'),
    toggleSancion: (ci: string) => 
        fetchJson('/sanciones', { method: 'POST', body: JSON.stringify({ ci }) }),

    // Reportes
    getReporteOcupacion: () => fetchJson('/reportes/ocupacion'),
    getReporteDemanda: () => fetchJson('/reportes/demanda'),
    getReporteFacultad: () => fetchJson('/reportes/facultad'),
};


import { Reserva, Sala, Participante, Sancion } from '../types';
import { RESERVAS_MOCK, SALAS, PARTICIPANTES, TURNOS } from '../constants';

let reservas = [...RESERVAS_MOCK];
let salas = [...SALAS];
let participantes = [...PARTICIPANTES];
let sanciones: Sancion[] = [];

export const getReservas = () => reservas;
export const getSalas = () => salas;
export const getParticipantes = () => participantes;
export const getTurnos = () => TURNOS;
export const getSanciones = () => sanciones;

// Helper to check roles
const isDocente = (p: Participante) => p.roles.some(r => r.rol === 'docente');
const isPosgrado = (p: Participante) => p.roles.some(r => r.tipo_programa === 'posgrado');

export const createReserva = (reserva: Omit<Reserva, 'id_reserva' | 'estado'>): { success: boolean; message: string } => {
  const user = participantes.find(u => u.ci === reserva.ci_solicitante);
  if (!user) return { success: false, message: 'Participante no encontrado' };

  // 1. Check Sanciones
  const sancionActiva = sanciones.find(s => s.ci_participante === user.ci && new Date(s.fecha_fin) > new Date());
  if (sancionActiva) {
    return { success: false, message: `Usuario sancionado hasta ${sancionActiva.fecha_fin}` };
  }

  const sala = salas.find(s => s.nombre_sala === reserva.nombre_sala && s.edificio === reserva.edificio);
  if (!sala) return { success: false, message: 'Sala no encontrada' };

  // 2. Check Room Type Permissions
  if (sala.tipo_sala === 'docente' && !isDocente(user)) {
    return { success: false, message: 'Sala exclusiva para docentes' };
  }
  if (sala.tipo_sala === 'posgrado' && !isPosgrado(user) && !isDocente(user)) {
    return { success: false, message: 'Sala exclusiva para posgrado o docentes' };
  }

  // 3. Check Occupancy
  const ocupada = reservas.some(r => 
    r.nombre_sala === reserva.nombre_sala && 
    r.edificio === reserva.edificio && 
    r.fecha === reserva.fecha && 
    r.id_turno === reserva.id_turno && 
    r.estado === 'activa'
  );
  if (ocupada) {
    return { success: false, message: 'La sala ya está reservada en este turno' };
  }

  // 4. Business Rules: Limits
  // "En el caso de los docentes y estudiantes de posgrado, no tienen ninguna de estas limitaciones con las salas que son exclusivas para ellos."
  const esExclusiva = sala.tipo_sala === 'docente' || sala.tipo_sala === 'posgrado';
  const esExento = (isDocente(user) || isPosgrado(user)) && esExclusiva;

  if (!esExento) {
    // Rule: Max 2 hours per day (across all buildings)
    const reservasDia = reservas.filter(r => 
      r.ci_solicitante === user.ci && 
      r.fecha === reserva.fecha && 
      r.estado === 'activa'
    );
    
    // If user tries to add 1 more reservation, check if they already have 2
    if (reservasDia.length >= 2) {
      return { success: false, message: 'Límite de 2 horas diarias excedido' };
    }

    // Rule: Max 3 active reservations per week (Simplification: total active)
    const reservasActivas = reservas.filter(r => 
      r.ci_solicitante === user.ci && 
      r.estado === 'activa'
    );
    if (reservasActivas.length >= 3) {
      return { success: false, message: 'Límite de 3 reservas activas excedido' };
    }
  }

  const newReserva: Reserva = {
    ...reserva,
    id_reserva: Math.floor(Math.random() * 100000),
    estado: 'activa'
  };
  
  reservas.push(newReserva);
  return { success: true, message: 'Reserva creada exitosamente' };
};

export const toggleSancion = (ci: string) => {
  const existingIndex = sanciones.findIndex(s => s.ci_participante === ci);
  if (existingIndex >= 0) {
    sanciones.splice(existingIndex, 1);
  } else {
    // Default 2 months sanction rule
    const inicio = new Date();
    const fin = new Date();
    fin.setMonth(fin.getMonth() + 2);
    
    sanciones.push({
      ci_participante: ci,
      fecha_inicio: inicio.toISOString().split('T')[0],
      fecha_fin: fin.toISOString().split('T')[0]
    });
  }
};

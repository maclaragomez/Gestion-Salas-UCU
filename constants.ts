
import { Edificio, Sala, Turno, Participante, Reserva } from './types';

export const EDIFICIOS: Edificio[] = [
  { nombre_edificio: 'Edificio Central', direccion: 'Av. 8 de Octubre 1234', departamento: 'Montevideo' },
  { nombre_edificio: 'Edificio Norte', direccion: 'Av. Italia 4567', departamento: 'Montevideo' },
  { nombre_edificio: 'Edificio Salud', direccion: 'Bvar. Artigas 2345', departamento: 'Montevideo' },
];

export const SALAS: Sala[] = [
  { nombre_sala: 'Sala 101', edificio: 'Edificio Central', capacidad: 15, tipo_sala: 'libre' },
  { nombre_sala: 'Sala 201', edificio: 'Edificio Central', capacidad: 8, tipo_sala: 'posgrado' },
  { nombre_sala: 'Sala 301', edificio: 'Edificio Norte', capacidad: 6, tipo_sala: 'docente' },
  { nombre_sala: 'Sala A1', edificio: 'Edificio Salud', capacidad: 12, tipo_sala: 'libre' },
  { nombre_sala: 'Sala B1', edificio: 'Edificio Salud', capacidad: 10, tipo_sala: 'posgrado' },
];

export const TURNOS: Turno[] = [
  { id_turno: 1, hora_inicio: '08:00:00', hora_fin: '09:00:00' },
  { id_turno: 2, hora_inicio: '09:00:00', hora_fin: '10:00:00' },
  { id_turno: 3, hora_inicio: '10:00:00', hora_fin: '11:00:00' },
  { id_turno: 4, hora_inicio: '11:00:00', hora_fin: '12:00:00' },
  { id_turno: 5, hora_inicio: '12:00:00', hora_fin: '13:00:00' },
  { id_turno: 6, hora_inicio: '13:00:00', hora_fin: '14:00:00' },
  { id_turno: 7, hora_inicio: '14:00:00', hora_fin: '15:00:00' },
  { id_turno: 8, hora_inicio: '15:00:00', hora_fin: '16:00:00' },
  { id_turno: 9, hora_inicio: '16:00:00', hora_fin: '17:00:00' },
  { id_turno: 10, hora_inicio: '17:00:00', hora_fin: '18:00:00' },
  { id_turno: 11, hora_inicio: '18:00:00', hora_fin: '19:00:00' },
  { id_turno: 12, hora_inicio: '19:00:00', hora_fin: '20:00:00' },
  { id_turno: 13, hora_inicio: '20:00:00', hora_fin: '21:00:00' },
  { id_turno: 14, hora_inicio: '21:00:00', hora_fin: '22:00:00' },
  { id_turno: 15, hora_inicio: '22:00:00', hora_fin: '23:00:00' },
];

export const PARTICIPANTES: Participante[] = [
  { 
    ci: '11111111', nombre: 'Juan', apellido: 'Pérez', email: 'juan.perez@ucu.edu.uy',
    roles: [{ nombre_programa: 'Ingeniería en Computación', rol: 'alumno', tipo_programa: 'grado' }]
  },
  { 
    ci: '22222222', nombre: 'María', apellido: 'Gómez', email: 'maria.gomez@ucu.edu.uy',
    roles: [{ nombre_programa: 'Maestría en IA', rol: 'alumno', tipo_programa: 'posgrado' }]
  },
  { 
    ci: '33333333', nombre: 'Carlos', apellido: 'López', email: 'carlos.lopez@ucu.edu.uy',
    roles: [{ nombre_programa: 'Psicología', rol: 'alumno', tipo_programa: 'grado' }]
  },
  { 
    ci: '44444444', nombre: 'Ana', apellido: 'Martínez', email: 'ana.martinez@ucu.edu.uy',
    roles: [{ nombre_programa: 'Medicina', rol: 'docente', tipo_programa: 'grado' }]
  },
  { 
    ci: '55555555', nombre: 'Pedro', apellido: 'Rodríguez', email: 'pedro.rodriguez@ucu.edu.uy',
    roles: [{ nombre_programa: 'Maestría en IA', rol: 'docente', tipo_programa: 'posgrado' }]
  },
  {
    ci: '99999999', nombre: 'Administrador', apellido: 'Sistema', email: 'admin@ucu.edu.uy',
    roles: [] 
  }
];

export const RESERVAS_MOCK: Reserva[] = [
  { id_reserva: 1, nombre_sala: 'Sala 101', edificio: 'Edificio Central', fecha: '2025-10-25', id_turno: 1, estado: 'finalizada', ci_solicitante: '11111111' },
  { id_reserva: 2, nombre_sala: 'Sala 101', edificio: 'Edificio Central', fecha: '2025-10-25', id_turno: 2, estado: 'finalizada', ci_solicitante: '11111111' },
];

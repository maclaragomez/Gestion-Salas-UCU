
export type TipoSala = 'libre' | 'posgrado' | 'docente';
export type EstadoReserva = 'activa' | 'cancelada' | 'sin_asistencia' | 'finalizada';
export type RolAcademico = 'alumno' | 'docente';
export type TipoPrograma = 'grado' | 'posgrado';

export interface Facultad {
  id_facultad: number;
  nombre: string;
}

export interface ProgramaAcademico {
  nombre_programa: string;
  id_facultad: number;
  tipo: TipoPrograma;
}

export interface Participante {
  ci: string;
  nombre: string;
  apellido: string;
  email: string;
  // Helper for frontend: denormalized from participante_programa_academico
  roles: {
    nombre_programa: string;
    rol: RolAcademico;
    tipo_programa: TipoPrograma; // Joined from ProgramaAcademico
  }[];
}

export interface Edificio {
  nombre_edificio: string;
  direccion: string;
  departamento: string;
}

export interface Sala {
  nombre_sala: string;
  edificio: string; // FK to nombre_edificio
  capacidad: number;
  tipo_sala: TipoSala;
}

export interface Turno {
  id_turno: number;
  hora_inicio: string; // 'HH:MM:SS'
  hora_fin: string;    // 'HH:MM:SS'
}

export interface Reserva {
  id_reserva: number;
  nombre_sala: string;
  edificio: string;
  fecha: string; // YYYY-MM-DD
  id_turno: number;
  estado: EstadoReserva;
  // Helper for display
  ci_solicitante: string;
}

export interface Sancion {
  ci_participante: string;
  fecha_inicio: string;
  fecha_fin: string;
}

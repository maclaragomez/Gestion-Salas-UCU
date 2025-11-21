
import React, { useState, useEffect } from 'react';
import { Edificio, Sala, Participante, Turno } from '../types';
import { api } from '../services/api';
import { Button } from './Button';
import { MapPin, Users, Clock, Calendar as CalendarIcon, CheckCircle2, Search, ArrowLeft } from 'lucide-react';

interface ReservationFlowProps {
  user: Participante;
  onSuccess: () => void;
}

export const ReservationFlow: React.FC<ReservationFlowProps> = ({ user, onSuccess }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [edificios, setEdificios] = useState<Edificio[]>([]);
  const [salas, setSalas] = useState<Sala[]>([]);
  const [turnos, setTurnos] = useState<Turno[]>([]);
  
  const [selectedEdificio, setSelectedEdificio] = useState<Edificio | null>(null);
  const [selectedSala, setSelectedSala] = useState<Sala | null>(null);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedTurnos, setSelectedTurnos] = useState<number[]>([]);
  const [participants, setParticipants] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getEdificios().then(setEdificios);
    api.getSalas().then(setSalas);
    api.getTurnos().then(setTurnos);
  }, []);

  const filteredSalas = salas.filter(r => 
    selectedEdificio && r.edificio === selectedEdificio.nombre_edificio &&
    r.capacidad >= participants
  );

  const handleBooking = async () => {
    if (!selectedSala || !selectedEdificio || selectedTurnos.length === 0) return;

    setError(null);
    try {
      for (const idTurno of selectedTurnos) {
        const res = await api.createReserva({
          ci_solicitante: user.ci,
          edificio: selectedEdificio.nombre_edificio,
          nombre_sala: selectedSala.nombre_sala,
          fecha: date,
          id_turno: idTurno
        });

        if (!res.success) {
          throw new Error(res.message);
        }
      }
      onSuccess();
    } catch (e: any) {
      setError(e.message);
    }
  };

  const toggleTurno = (id: number) => {
    if (selectedTurnos.includes(id)) {
      setSelectedTurnos(selectedTurnos.filter(t => t !== id));
    } else {
      setSelectedTurnos([...selectedTurnos, id]);
    }
  };

  return (
    <div className="animate-fade-in space-y-6">
      {/* Progress Header */}
      <div className="flex items-center justify-between mb-8 px-2">
         <div className={`flex-1 h-1 rounded-full mr-2 ${step >= 1 ? 'bg-ucu-blue' : 'bg-gray-200'}`}></div>
         <div className={`flex-1 h-1 rounded-full mr-2 ${step >= 2 ? 'bg-ucu-blue' : 'bg-gray-200'}`}></div>
         <div className={`flex-1 h-1 rounded-full ${step >= 3 ? 'bg-ucu-blue' : 'bg-gray-200'}`}></div>
      </div>

      {error && (
          <div className="p-4 bg-red-50 text-ucu-red rounded-xl border border-red-100 flex items-center gap-3 animate-shake">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <span className="text-sm font-medium">{error}</span>
            <button onClick={() => setError(null)} className="ml-auto font-bold hover:text-red-800">&times;</button>
          </div>
      )}

      {/* Step 1: Context */}
      {step === 1 && (
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 font-heading mb-6">¿Cuándo y dónde quieres estudiar?</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
               <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Fecha</label>
                 <div className="relative group">
                    <input 
                        type="date" 
                        value={date} 
                        onChange={(e) => setDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 pl-12 focus:ring-2 focus:ring-ucu-blue/20 focus:border-ucu-blue outline-none transition-all font-medium text-gray-700"
                    />
                    <CalendarIcon className="absolute left-4 top-4 text-gray-400 group-focus-within:text-ucu-blue transition-colors" size={20}/>
                 </div>
               </div>
               <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Personas</label>
                 <div className="relative group">
                    <input 
                        type="number" 
                        min={1} 
                        max={15}
                        value={participants}
                        onChange={(e) => setParticipants(parseInt(e.target.value))}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 pl-12 focus:ring-2 focus:ring-ucu-blue/20 focus:border-ucu-blue outline-none transition-all font-medium text-gray-700"
                    />
                    <Users className="absolute left-4 top-4 text-gray-400 group-focus-within:text-ucu-blue transition-colors" size={20}/>
                 </div>
               </div>
            </div>

            <div className="space-y-3">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Sede</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {edificios.map(b => (
                    <button
                        key={b.nombre_edificio}
                        onClick={() => setSelectedEdificio(b)}
                        className={`p-6 rounded-2xl text-left transition-all border-2 ${
                            selectedEdificio?.nombre_edificio === b.nombre_edificio 
                            ? 'border-ucu-blue bg-blue-50/50 text-ucu-blue ring-1 ring-ucu-blue/20' 
                            : 'border-transparent bg-gray-50 text-gray-600 hover:bg-gray-100'
                        }`}
                    >
                        <div className="font-bold font-heading mb-1">{b.nombre_edificio}</div>
                        <div className="text-xs opacity-70 flex items-center gap-1.5"><MapPin size={12}/> {b.direccion}</div>
                    </button>
                    ))}
                </div>
            </div>

            <div className="flex justify-end mt-10">
              <Button disabled={!selectedEdificio} onClick={() => setStep(2)} size="lg" className="px-8">
                Buscar Sala <Search size={18} className="ml-2"/>
              </Button>
            </div>
        </div>
      )}

      {/* Step 2: Room Selection */}
      {step === 2 && (
        <div className="space-y-6">
            <div className="flex items-center gap-4 mb-2">
                <button onClick={() => setStep(1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h3 className="text-xl font-bold text-gray-900 font-heading">Selecciona una Sala</h3>
                    <p className="text-sm text-gray-500">Mostrando opciones en {selectedEdificio?.nombre_edificio}</p>
                </div>
            </div>
            
            {filteredSalas.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm">
                  <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="text-gray-400"/>
                  </div>
                  <p className="text-gray-900 font-medium">No hay salas disponibles</p>
                  <p className="text-sm text-gray-500 mt-1">Intenta con otro edificio o menos participantes.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredSalas.map(room => (
                  <button
                    key={room.nombre_sala}
                    onClick={() => setSelectedSala(room)}
                    className={`group p-6 rounded-2xl text-left relative transition-all border-2 ${
                        selectedSala?.nombre_sala === room.nombre_sala 
                        ? 'border-ucu-blue bg-white shadow-lg ring-1 ring-ucu-blue/10' 
                        : 'border-transparent bg-white hover:border-gray-200 shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">{room.tipo_sala}</div>
                            <div className={`text-lg font-bold font-heading ${selectedSala?.nombre_sala === room.nombre_sala ? 'text-ucu-blue' : 'text-gray-900'}`}>{room.nombre_sala}</div>
                        </div>
                        <div className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full font-medium ${
                            selectedSala?.nombre_sala === room.nombre_sala ? 'bg-blue-50 text-ucu-blue' : 'bg-gray-50 text-gray-600'
                        }`}>
                            <Users size={14}/> {room.capacidad}
                        </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
            
             <div className="flex justify-end pt-4">
              <Button disabled={!selectedSala} onClick={() => setStep(3)} size="lg" className="px-8">
                  Continuar
              </Button>
            </div>
        </div>
      )}

      {/* Step 3: Time Selection */}
      {step === 3 && (
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
             <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-6">
                <button onClick={() => setStep(2)} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h3 className="text-xl font-bold text-gray-900 font-heading">Confirmar Horario</h3>
                    <p className="text-sm text-gray-500">{selectedSala?.nombre_sala} • {date}</p>
                </div>
            </div>

            <div className="mb-8">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {turnos.map(t => {
                       const isSelected = selectedTurnos.includes(t.id_turno);
                       return (
                        <button
                            key={t.id_turno}
                            onClick={() => toggleTurno(t.id_turno)}
                            className={`py-3 px-2 rounded-xl text-sm flex flex-col items-center justify-center transition-all border ${
                                isSelected 
                                ? 'bg-ucu-blue text-white border-ucu-blue shadow-lg shadow-blue-900/20 scale-[1.02]' 
                                : 'bg-white text-gray-600 border-gray-200 hover:border-ucu-blue/50 hover:text-ucu-blue'
                            }`}
                        >
                            <span className="font-bold text-[10px] uppercase tracking-wider opacity-70 mb-1">Turno {t.id_turno}</span>
                            <span className="font-semibold text-base">{t.hora_inicio.substring(0,5)}</span>
                        </button>
                    )})}
                </div>
            </div>

            <div className="flex items-center justify-between bg-gray-50 p-6 rounded-xl border border-gray-100">
                <div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total seleccionado</div>
                    <div className="text-2xl font-bold text-ucu-blue font-heading">{selectedTurnos.length} Horas</div>
                </div>
                <Button onClick={handleBooking} disabled={selectedTurnos.length === 0} size="lg" className="px-8 shadow-xl shadow-blue-900/10">
                 Confirmar <CheckCircle2 size={18} className="ml-2"/>
                </Button>
            </div>
        </div>
      )}
    </div>
  );
};


import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Participante, Sala, Sancion } from '../types';
import { Button } from './Button';
import { Ban, CheckCircle, Trash2, Plus, Home, Search, Filter } from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'participantes' | 'salas'>('participantes');
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const [salas, setSalas] = useState<Sala[]>([]);
  const [sanciones, setSanciones] = useState<Sancion[]>([]);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    api.getParticipantes().then(setParticipantes);
    api.getSalas().then(setSalas);
  }, [refresh]);

  useEffect(() => {
      api.getSanciones().then(setSanciones);
  }, [refresh]);

  const isSancionado = (ci: string) => sanciones.some(s => s.ci_participante === ci);

  const handleSanction = async (ci: string) => {
    await api.toggleSancion(ci);
    setRefresh(prev => prev + 1);
  };

  return (
    <div className="animate-fade-in">
        <div className="flex items-center gap-4 mb-8 border-b border-gray-200 pb-4">
            <button 
                onClick={() => setActiveTab('participantes')}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'participantes' ? 'bg-ucu-blue text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
            >
                Participantes
            </button>
            <button 
                onClick={() => setActiveTab('salas')}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'salas' ? 'bg-ucu-blue text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
            >
                Salas y Edificios
            </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {activeTab === 'participantes' && (
                <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div className="relative w-72 group">
                             <input type="text" placeholder="Buscar por CI o Nombre..." className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-ucu-blue/20 focus:bg-white outline-none transition-all" />
                             <Search size={18} className="absolute left-3 top-3 text-gray-400 group-focus-within:text-ucu-blue" />
                        </div>
                        <div className="flex gap-2">
                             <Button size="sm" variant="secondary"><Filter size={14} className="mr-2"/> Filtrar</Button>
                             <Button size="sm" variant="secondary">Exportar</Button>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider font-heading">CI</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider font-heading">Usuario</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider font-heading">Programa</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider font-heading">Estado</th>
                                    <th className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-wider font-heading">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {participantes.map(p => {
                                    const sancionado = isSancionado(p.ci);
                                    return (
                                    <tr key={p.ci} className="hover:bg-gray-50/50 transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500">{p.ci}</td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-bold text-gray-900">{p.nombre} {p.apellido}</div>
                                            <div className="text-xs text-gray-500">{p.email}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                            {p.roles.map((r, idx) => (
                                                <div key={idx} className="flex flex-col">
                                                    <span className="font-medium">{r.nombre_programa}</span>
                                                    <span className="text-[10px] uppercase text-gray-400">{r.rol} • {r.tipo_programa}</span>
                                                </div>
                                            ))}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {sancionado ? (
                                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-red-50 text-red-600 border border-red-100">
                                                    Sancionado
                                                </span>
                                            ) : (
                                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-green-50 text-green-600 border border-green-100">
                                                    Activo
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <Button 
                                                size="sm" 
                                                variant={sancionado ? "primary" : "secondary"}
                                                className={!sancionado ? "opacity-0 group-hover:opacity-100 text-red-600 border-red-100 hover:bg-red-50" : ""}
                                                onClick={() => handleSanction(p.ci)}
                                            >
                                                {sancionado ? <CheckCircle size={14} className="mr-1"/> : <Ban size={14} className="mr-1"/>}
                                                {sancionado ? "Levantar" : "Sancionar"}
                                            </Button>
                                        </td>
                                    </tr>
                                )})}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'salas' && (
                <div className="p-8">
                    <div className="flex justify-end mb-8">
                        <Button size="sm"><Plus size={16} className="mr-2"/> Nueva Sala</Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {salas.map(sala => (
                            <div key={sala.nombre_sala} className="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:border-ucu-blue/30 transition-all duration-300">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="bg-blue-50 p-2.5 rounded-xl text-ucu-blue group-hover:bg-ucu-blue group-hover:text-white transition-colors">
                                        <Home size={20}/>
                                    </div>
                                    <span className="text-[10px] font-bold uppercase tracking-widest bg-gray-50 px-2.5 py-1 rounded-lg text-gray-500 border border-gray-100">{sala.edificio}</span>
                                </div>
                                
                                <h3 className="font-bold text-gray-900 font-heading text-xl mb-2">
                                    {sala.nombre_sala}
                                </h3>
                                <p className="text-sm text-gray-500 mb-6">Capacidad para <strong className="text-gray-900">{sala.capacidad}</strong> personas</p>
                                
                                <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                                    <span className={`text-[10px] px-2.5 py-1 rounded-md font-bold uppercase tracking-wider ${
                                        sala.tipo_sala === 'libre' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'
                                    }`}>
                                        {sala.tipo_sala}
                                    </span>
                                    
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1.5 text-gray-400 hover:text-ucu-blue hover:bg-gray-100 rounded-md transition-colors"><Search size={16}/></button>
                                        <button className="p-1.5 text-gray-400 hover:text-ucu-red hover:bg-red-50 rounded-md transition-colors"><Trash2 size={16}/></button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    </div>
  );
};

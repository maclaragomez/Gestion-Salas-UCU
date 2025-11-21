
import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, LineChart, Line, CartesianGrid } from 'recharts';
import { Button } from './Button';
import { api } from '../services/api';
import { Download } from 'lucide-react';

export const Reports: React.FC = () => {
  const [dataOccupancy, setDataOccupancy] = useState([]);
  const [dataDemand, setDataDemand] = useState([]);
  const [dataFaculty, setDataFaculty] = useState([]);

  useEffect(() => {
      api.getReporteOcupacion().then(setDataOccupancy);
      api.getReporteDemanda().then(setDataDemand);
      api.getReporteFacultad().then(setDataFaculty);
  }, []);

  return (
    <div className="space-y-8 animate-fade-in">
       <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
            <h2 className="text-2xl font-bold text-ucu-blue font-heading">Reportes de Gestión</h2>
            <p className="text-sm text-gray-500">Métricas de ocupación y uso de instalaciones.</p>
        </div>
        <Button variant="secondary" size="sm" className="gap-2">
            <Download size={16} /> Exportar PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Ocupación por Edificio */}
        <div className="bg-white p-6 rounded border border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6 font-heading text-sm uppercase tracking-wider border-l-4 border-ucu-blue pl-3">Ocupación por Edificio</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataOccupancy} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={80} axisLine={false} tickLine={false} tick={{fill: '#4B5563', fontSize: 12, fontWeight: 500}} />
                <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{ border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="ocupacion" fill="#002855" barSize={24} radius={[0, 4, 4, 0]} label={{ position: 'right', fill: '#6B7280', fontSize: 12 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Demanda por Hora */}
        <div className="bg-white p-6 rounded border border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-6 font-heading text-sm uppercase tracking-wider border-l-4 border-ucu-red pl-3">Demanda por Franja Horaria</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dataDemand} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip contentStyle={{ border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="demanda" stroke="#E31C23" strokeWidth={3} dot={{ r: 4, fill: '#E31C23', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Reservas por Facultad */}
         <div className="bg-white p-6 rounded border border-gray-200 shadow-sm lg:col-span-2">
          <h3 className="font-bold text-gray-800 mb-6 font-heading text-sm uppercase tracking-wider border-l-4 border-ucu-blue pl-3">Reservas por Facultad</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataFaculty} margin={{ top: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#4B5563', fontSize: 12, fontWeight: 500}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} />
                <Tooltip cursor={{fill: '#F9FAFB'}} contentStyle={{ border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="reservas" fill="#004A8F" radius={[4, 4, 0, 0]} barSize={50} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

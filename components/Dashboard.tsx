
import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { api } from '../services/api';
import { Users, Calendar, AlertOctagon, LayoutGrid, ArrowRight } from 'lucide-react';

const COLORS = ['#002855', '#004A8F', '#E5E7EB'];

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; trend?: string }> = ({ title, value, icon, trend }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group">
    <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl bg-gray-50 text-ucu-blue group-hover:bg-blue-50 group-hover:text-ucu-lightBlue transition-colors`}>
            {icon}
        </div>
        {trend && <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">{trend}</span>}
    </div>
    <div>
      <h3 className="text-3xl font-bold text-gray-900 font-heading mb-1 tracking-tight">{value}</h3>
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">{title}</p>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    reservasActivas: 0,
    salasTotal: 0,
    usuarios: 0,
    sanciones: 0,
    roomsByType: [] as any[]
  });

  useEffect(() => {
    const fetchData = async () => {
        const [reservas, salas, participantes, sanciones] = await Promise.all([
            api.getReservas(),
            api.getSalas(),
            api.getParticipantes(),
            api.getSanciones()
        ]);

        const activas = reservas.filter(r => r.estado === 'activa').length;
        
        const roomsByType = [
            { name: 'Libre', value: salas.filter(r => r.tipo_sala === 'libre').length },
            { name: 'Posgrado', value: salas.filter(r => r.tipo_sala === 'posgrado').length },
            { name: 'Docente', value: salas.filter(r => r.tipo_sala === 'docente').length },
        ];

        setStats({
            reservasActivas: activas,
            salasTotal: salas.length,
            usuarios: participantes.length,
            sanciones: sanciones.length,
            roomsByType
        });
    };
    fetchData();
  }, []);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
            <h2 className="text-3xl font-bold text-gray-900 font-heading tracking-tight">Hola, Bienvenido 👋</h2>
            <p className="text-gray-500 mt-1">Aquí tienes un resumen de la actividad de hoy.</p>
        </div>
        <div className="text-sm text-gray-400 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
            {new Date().toLocaleDateString('es-UY', { weekday: 'long', day: 'numeric', month: 'long' })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Reservas Activas" value={stats.reservasActivas} icon={<Calendar size={22} />} trend="+12%" />
        <StatCard title="Salas Totales" value={stats.salasTotal} icon={<LayoutGrid size={22} />} />
        <StatCard title="Usuarios Activos" value={stats.usuarios} icon={<Users size={22} />} trend="+5%" />
        <StatCard title="Sanciones" value={stats.sanciones} icon={<AlertOctagon size={22} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
             <h3 className="text-lg font-bold text-gray-900 font-heading">Distribución de Salas</h3>
             <button className="text-ucu-blue text-sm font-medium hover:underline">Ver reporte completo</button>
          </div>
          <div className="flex items-center justify-center h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.roomsByType}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  cornerRadius={6}
                >
                  {stats.roomsByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-ucu-blue text-white p-8 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between">
             <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
             
             <div>
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm">
                    <Calendar size={24} className="text-white"/>
                </div>
                <h3 className="text-2xl font-bold font-heading mb-2">Reserva tu sala</h3>
                <p className="text-blue-200 text-sm leading-relaxed mb-6">
                    Accede rápidamente a la disponibilidad de salas y asegura tu espacio de estudio.
                </p>
             </div>
             
             <button className="w-full bg-white text-ucu-blue font-bold py-3 rounded-xl hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 group">
                 Comenzar <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
             </button>
        </div>
      </div>
    </div>
  );
};

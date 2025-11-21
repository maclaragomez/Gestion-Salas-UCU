
import React, { useEffect, useState } from 'react';
import { Participante, Sancion } from '../types';
import { Bell } from 'lucide-react';
import { api } from '../services/api';

interface HeaderProps {
  user: Participante | null;
  onLogout: () => void;
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ user, title }) => {
  const [sanciones, setSanciones] = useState<Sancion[]>([]);

  useEffect(() => {
    if (user) {
      api.getSanciones().then(setSanciones).catch(console.error);
    }
  }, [user]);

  const isSancionado = user && sanciones.some(s => s.ci_participante === user.ci);

  return (
    <header className="bg-[#F8F9FC] h-24 flex items-center justify-between px-6 md:px-12 sticky top-0 z-10">
      <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-gray-900 font-heading tracking-tight">{title}</h1>
          <div className="flex items-center gap-2 text-xs text-gray-400 font-medium mt-1">
              <span>Portal UCU</span>
              <span>/</span>
              <span className="text-ucu-blue">{title}</span>
          </div>
      </div>

      <div className="flex items-center gap-6">
        {user && (
          <div className="flex items-center gap-4">
             <button className="relative p-2.5 bg-white rounded-full text-gray-400 hover:text-ucu-blue hover:shadow-md transition-all border border-gray-100">
                <Bell size={20} />
                {isSancionado && (
                    <span className="absolute top-2 right-2.5 h-2 w-2 bg-ucu-red rounded-full ring-2 ring-white"></span>
                )}
             </button>
             
             <div className="hidden md:block text-right">
                <div className="text-sm font-bold text-gray-900">{user.nombre} {user.apellido}</div>
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                   {user.roles.length > 0 ? user.roles[0].tipo_programa : 'Admin'}
                </div>
             </div>
          </div>
        )}
      </div>
    </header>
  );
};

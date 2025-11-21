import React, { useState } from 'react';
import { Participante } from './types';
import { api } from './services/api';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ReservationFlow } from './components/ReservationFlow';
import { AdminPanel } from './components/AdminPanel';
import { Reports } from './components/Reports';
import { Button } from './components/Button';
import { LayoutDashboard, CalendarPlus, List, Settings, FileBarChart, ChevronRight, LogOut } from 'lucide-react';

type View = 'dashboard' | 'new-reservation' | 'my-reservations' | 'admin' | 'reports';

const UCULogo: React.FC<{ variant?: 'light' | 'dark', className?: string }> = ({ variant = 'dark', className = '' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-ucu-blue';
  const subTextColor = variant === 'light' ? 'text-blue-200' : 'text-gray-500';
  const shieldBg = variant === 'light' ? 'fill-white' : 'fill-[#002855]';
  const crossFill = variant === 'light' ? 'fill-[#002855]' : 'fill-white';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width="42" height="42" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Escudo Base */}
        <path d="M50 95C50 95 90 80 90 50V15H10V50C10 80 50 95 50 95Z" className={shieldBg}/>
        {/* Cruz */}
        <path d="M42 25H58V40H73V56H58V75H42V56H27V40H42V25Z" className={crossFill}/>
      </svg>
      
      <div className="leading-tight flex flex-col justify-center">
        <span className={`block font-heading font-bold text-xl tracking-tight leading-none ${textColor}`}>UCU</span>
        <span className={`block text-[10px] font-semibold uppercase tracking-widest leading-none mt-0.5 ${subTextColor}`}>Universidad Católica</span>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<Participante | null>(null);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [loginEmail, setLoginEmail] = useState('juan.perez@ucu.edu.uy');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
        const user = await api.login(loginEmail);
        setCurrentUser(user);
        setCurrentView('dashboard');
    } catch (err) {
        alert('Error de login: Verifique que el backend esté corriendo y el usuario exista.');
    } finally {
        setLoading(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('dashboard');
  };

  const isAdmin = currentUser?.email === 'admin@ucu.edu.uy';

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-0">
        <div className="bg-white md:rounded-2xl shadow-2xl w-full max-w-5xl flex overflow-hidden min-h-[600px] animate-fade-in">
          
          <div className="hidden md:flex w-5/12 bg-ucu-blue p-12 flex-col justify-between relative">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.ucu.edu.uy/sites/default/files/styles/slider_home/public/slider/2022-03/CAMPUS%20MONTEVIDEO.jpg')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-ucu-blue/80 to-ucu-blue/95"></div>
             
             <div className="relative z-10">
                <UCULogo variant="light" />
                <div className="mt-12 space-y-6">
                    <h1 className="text-4xl font-heading font-bold text-white leading-tight">
                        Tu espacio de estudio,<br/> asegurado.
                    </h1>
                    <p className="text-blue-100 font-light text-lg leading-relaxed">
                        Gestiona tus reservas de salas de manera rápida y sencilla a través del Portal de Autogestión.
                    </p>
                </div>
             </div>

             <div className="relative z-10 text-xs text-blue-300 border-t border-blue-400/30 pt-6">
                 Universidad Católica del Uruguay
             </div>
          </div>

          <div className="w-full md:w-7/12 p-12 lg:p-16 flex flex-col justify-center">
            <div className="md:hidden mb-8">
                 <UCULogo />
            </div>

            <div className="max-w-sm mx-auto w-full">
                <h2 className="text-2xl font-bold text-gray-900 font-heading mb-2">Bienvenido</h2>
                <p className="text-gray-500 mb-8">Ingresa tus credenciales institucionales.</p>
                
                <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Correo Institucional</label>
                    <input 
                    type="email" 
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full border border-gray-200 bg-gray-50 rounded-lg p-3.5 focus:ring-2 focus:ring-ucu-blue/20 focus:border-ucu-blue outline-none transition-all"
                    placeholder="nombre@ucu.edu.uy"
                    />
                </div>
                
                <Button type="submit" disabled={loading} className="w-full justify-center mt-6 py-4 text-base shadow-lg shadow-blue-900/10 hover:shadow-blue-900/20 transition-all" size="lg">
                    {loading ? 'Ingresando...' : <>Ingresar al Portal <ChevronRight size={18} className="ml-2"/></>}
                </Button>
                </form>

                <div className="mt-10 pt-6 border-t border-gray-100">
                    <p className="text-xs text-center text-gray-400 mb-4">Usuarios de prueba (BD)</p>
                    <div className="flex gap-2 justify-center flex-wrap">
                        <button onClick={() => setLoginEmail('juan.perez@ucu.edu.uy')} className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-gray-600 transition-colors">Alumno</button>
                        <button onClick={() => setLoginEmail('ana.martinez@ucu.edu.uy')} className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-gray-600 transition-colors">Docente</button>
                        <button onClick={() => setLoginEmail('admin@ucu.edu.uy')} className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-gray-600 transition-colors">Admin</button>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const SidebarItem = ({ view, icon, label }: { view: View; icon: React.ReactNode; label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`w-full flex items-center gap-3.5 px-6 py-3.5 transition-all font-medium text-sm rounded-xl mx-2 mb-1 max-w-[calc(100%-16px)] ${
        currentView === view 
          ? 'bg-blue-800/50 text-white shadow-inner' 
          : 'text-blue-100 hover:bg-white/5 hover:text-white'
      }`}
    >
      <span className={`${currentView === view ? 'text-white' : 'text-blue-300'}`}>{icon}</span>
      <span className="font-heading tracking-wide">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex bg-[#F8F9FC] font-sans">
      <aside className="w-72 bg-ucu-blue hidden md:flex flex-col fixed h-full z-20 shadow-2xl">
        <div className="h-24 flex items-center px-8">
             <UCULogo variant="light" />
        </div>
        
        <nav className="flex-1 py-6 space-y-6 overflow-y-auto px-2">
          <div>
            <div className="px-6 mb-3 text-[10px] font-bold text-blue-300/60 uppercase tracking-widest font-heading">Principal</div>
            <SidebarItem view="dashboard" icon={<LayoutDashboard size={18} />} label="Inicio" />
            <SidebarItem view="new-reservation" icon={<CalendarPlus size={18} />} label="Reservar Sala" />
            <SidebarItem view="my-reservations" icon={<List size={18} />} label="Mis Reservas" />
          </div>
          
          {isAdmin && (
             <div>
               <div className="px-6 mb-3 text-[10px] font-bold text-blue-300/60 uppercase tracking-widest font-heading">Gestión</div>
               <SidebarItem view="admin" icon={<Settings size={18} />} label="Administración" />
               <SidebarItem view="reports" icon={<FileBarChart size={18} />} label="Reportes BI" />
             </div>
          )}
        </nav>

        <div className="p-6 m-4 bg-blue-900/50 rounded-xl border border-blue-800/50">
           <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-blue-800 flex items-center justify-center text-blue-200 font-bold text-xs">
                  {currentUser.nombre[0]}{currentUser.apellido[0]}
               </div>
               <div className="overflow-hidden">
                   <div className="text-xs font-bold text-white truncate">{currentUser.nombre} {currentUser.apellido}</div>
                   <div className="text-[10px] text-blue-300 truncate">Sesión Activa</div>
               </div>
               <button onClick={handleLogout} className="ml-auto text-blue-300 hover:text-white"><LogOut size={14}/></button>
           </div>
        </div>
      </aside>

      <main className="flex-1 md:ml-72 flex flex-col min-h-screen">
        <Header user={currentUser} onLogout={handleLogout} title={
            currentView === 'dashboard' ? 'Panel Principal' :
            currentView === 'new-reservation' ? 'Nueva Reserva' :
            currentView === 'my-reservations' ? 'Historial' :
            currentView === 'admin' ? 'Administración' : 'Reportes'
        } />
        
        <div className="flex-1 p-6 md:p-12 overflow-auto">
          <div className="max-w-6xl mx-auto space-y-8">
            {currentView === 'dashboard' && <Dashboard />}
            {currentView === 'new-reservation' && <ReservationFlow user={currentUser} onSuccess={() => setCurrentView('my-reservations')} />}
            {currentView === 'my-reservations' && (
              <div className="bg-white rounded-2xl border border-gray-100 p-10 shadow-sm animate-fade-in">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-ucu-blue font-heading">Mis Reservas</h2>
                    <Button onClick={() => setCurrentView('new-reservation')} size="sm">Nueva Reserva</Button>
                </div>
                {/* Componente lista de reservas se podría implementar aquí */}
                <div className="p-16 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200 text-gray-400">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-gray-300">
                        <List size={24}/>
                    </div>
                    <p className="font-medium">Visualización de historial disponible en Dashboard</p>
                </div>
              </div>
            )}
            {currentView === 'admin' && isAdmin && <AdminPanel />}
            {currentView === 'reports' && isAdmin && <Reports />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
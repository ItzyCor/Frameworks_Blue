'use client';
import { useState } from 'react';

const initialFrameworks = [
  { id: 1, nombre: "BUELNA SALAZAR IVAN DE JESUS", edad: 21, fecha: "15-08-2004", sexo: "H", correo: "ivan.buelna@frameworks.com" },
  { id: 2, nombre: "CARVAJAL BLANCAS JORGE ADRIAN", edad: 22, fecha: "03-11-2003", sexo: "H", correo: "jorge.carv@frameworks.com" },
  { id: 3, nombre: "CORONA CALVILLO JESUS SALVADOR", edad: 20, fecha: "24-01-2006", sexo: "H", correo: "elprogramadorsadecv@gmail.com" },
  { id: 4, nombre: "DIAZ CASTRO AARON", edad: 23, fecha: "19-02-2003", sexo: "H", correo: "aaron.diaz@frameworks.com" },
  { id: 5, nombre: "GARCIA AVILA ISIDRO ARTURO", edad: 21, fecha: "30-05-2004", sexo: "H", correo: "arturo.garcia@frameworks.com" }
];

const mockBitacora = [
  { nombre: "BUELNA SALAZAR IVAN DE JESUS", acceso: "28-Jun-2026", os: "Windows" },
  { nombre: "CARVAJAL BLANCAS JORGE ADRIAN", acceso: "27-Jun-2026", os: "Windows" },
  { nombre: "CORONA CALVILLO JESUS SALVADOR", acceso: "26-Jun-2026", os: "Linux" }
];

const rolesPermissions = {
  admin: { nuevo: true, desplegar: true, editar: true, eliminar: true, label: "Administrador" },
  user: { nuevo: false, desplegar: true, editar: false, eliminar: false, label: "Invitado Limitado" }
};

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userRole, setUserRole] = useState(null);

  // ESTADO DINÁMICO PARA COLABORADORES
  const [frameworks, setFrameworks] = useState(initialFrameworks);

  const [activeView, setActiveView] = useState('dashboard');
  const [selectedId, setSelectedId] = useState(null);
  
  // ESTADOS PARA EL MODAL
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create'); 
  
  // CAMPOS DEL FORMULARIO
  const [formNombre, setFormNombre] = useState('');
  const [formEdad, setFormEdad] = useState('');
  const [formFecha, setFormFecha] = useState('');
  const [formCorreo, setFormCorreo] = useState('');

  const currentPermissions = rolesPermissions[userRole] || { nuevo: false, desplegar: false, editar: false, eliminar: false };
  const selectedUser = frameworks.find(f => f.id === selectedId);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@frameworks.com' && password === 'admin123') {
      setUserRole('admin');
      setIsAuthenticated(true);
    } else if (email === 'user@frameworks.com' && password === 'user123') {
      setUserRole('user');
      setIsAuthenticated(true);
    } else {
      alert('Credenciales inválidas.\n\nAdmin: admin@frameworks.com / admin123\nUser: user@frameworks.com / user123');
    }
  };

  const openCreateModal = () => {
    setModalMode('create');
    setFormNombre('');
    setFormEdad('');
    setFormFecha('');
    setFormCorreo('');
    setIsModalOpen(true);
  };

  const openEditModal = () => {
    if (!selectedId) return alert('Por favor, selecciona un registro de la lista primero.');
    setModalMode('edit');
    setFormNombre(selectedUser.nombre);
    setFormEdad(selectedUser.edad);
    setFormFecha(selectedUser.fecha);
    setFormCorreo(selectedUser.correo);
    setIsModalOpen(true);
  };

  const handleSaveColaborador = (e) => {
    e.preventDefault();
    if (modalMode === 'create') {
      const nuevoColaborador = {
        id: Date.now(),
        nombre: formNombre.toUpperCase(),
        edad: parseInt(formEdad) || 0,
        fecha: formFecha,
        sexo: "H",
        correo: formCorreo
      };
      setFrameworks([...frameworks, nuevoColaborador]);
    } else if (modalMode === 'edit') {
      setFrameworks(frameworks.map(f => f.id === selectedId ? {
        ...f,
        nombre: formNombre.toUpperCase(),
        edad: parseInt(formEdad) || 0,
        fecha: formFecha,
        correo: formCorreo
      } : f));
    }
    setIsModalOpen(false);
  };

  const handleDeleteColaborador = () => {
    if (!selectedId) return alert('Por favor, selecciona un registro de la lista primero.');
    if (confirm(`¿Estás seguro de que deseas eliminar a ${selectedUser?.nombre}?`)) {
      setFrameworks(frameworks.filter(f => f.id !== selectedId));
      setSelectedId(null);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="main-wrapper relative min-h-screen w-full flex items-center justify-center bg-[#06141B] p-4">
        <style dangerouslySetInnerHTML={{__html: `
          @import url('https://fonts.googleapis.com/css2?family=Alex+Brush&family=Montserrat:wght@300;500;700;900&display=swap');
          .font-script { font-family: 'Alex Brush', cursive; }
          .font-montserrat { font-family: 'Montserrat', sans-serif; }
          @keyframes floatAnimation {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-12px); }
            100% { transform: translateY(0px); }
          }
          .animate-floating-card {
            animation: floatAnimation 6s ease-in-out infinite;
            box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.7);
          }
        `}} />

        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none mix-blend-lighten z-0"
          style={{ backgroundImage: `url('/los cabos.jpg')` }}
        />

        <div className="animate-floating-card w-full max-w-[950px] min-h-[580px] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 relative z-10 transition-all duration-500">
          
          <div className="md:col-span-5 bg-[#F9F3E7] p-8 md:p-12 flex flex-col justify-center relative z-20">
            <div className="w-full max-w-[280px] mx-auto flex flex-col justify-center">
              <h2 className="font-montserrat text-2xl font-bold text-[#0B2545] tracking-widest mb-10 text-left uppercase">
                Sign Up
              </h2>
              <form onSubmit={handleLogin} className="space-y-5">
                <div className="relative flex items-center">
                  <span className="absolute left-4 text-[#00A896] text-sm opacity-80">👤</span>
                  <input 
                    type="email" 
                    placeholder="e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-11 pr-4 py-2.5 bg-[#0B2545]/5 text-[#0B2545] placeholder-[#0B2545]/50 text-xs font-semibold rounded-full outline-none focus:ring-2 focus:ring-[#00A896]/30 transition-all"
                  />
                </div>

                <div className="relative flex items-center">
                  <span className="absolute left-4 text-[#00A896] text-sm opacity-80">🔒</span>
                  <input 
                    type="password" 
                    placeholder="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-11 pr-4 py-2.5 bg-[#0B2545]/5 text-[#0B2545] placeholder-[#0B2545]/50 text-xs font-semibold rounded-full outline-none focus:ring-2 focus:ring-[#00A896]/30 transition-all"
                  />
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full md:w-auto px-10 py-2.5 bg-[#00A896] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md hover:bg-[#028090] hover:scale-105 active:scale-95 transition-all duration-300">
                    SIGN UP
                  </button>
                </div>
              </form>

              <div className="flex items-center gap-3 mt-14">
                <div className="w-8 h-8 rounded-full bg-[#3B5998] flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:scale-110 hover:-translate-y-0.5 shadow-sm transition-all duration-300">f</div>
                <div className="w-8 h-8 rounded-full bg-[#EA4335] flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:scale-110 hover:-translate-y-0.5 shadow-sm transition-all duration-300">G</div>
                <div className="w-8 h-8 rounded-full bg-[#1DA1F2] flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:scale-110 hover:-translate-y-0.5 shadow-sm transition-all duration-300">t</div>
              </div>
            </div>
          </div>

          <div className="hidden md:block absolute top-0 bottom-0 left-[41.5%] w-[32px] z-30 pointer-events-none">
            <svg className="h-full w-full fill-[#F9F3E7]" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,0 Q15,5 5,10 T20,20 T10,30 T30,40 T15,50 T40,60 T20,70 T45,80 T25,90 T0,100 Z" />
            </svg>
          </div>

          <div 
            className="hidden md:flex md:col-span-7 relative p-12 flex-col justify-end items-start bg-cover bg-center"
            style={{ backgroundImage: `linear-gradient(to right, rgba(6, 20, 27, 0.2), rgba(6, 20, 27, 0)), url('/los cabos.jpg')` }}
          >
            <div className="absolute inset-0 bg-[#00A896]/5 mix-blend-multiply"></div>
            <div className="relative z-10 text-white pl-4 mb-2">
              <h1 className="font-script text-7xl text-white drop-shadow-2xl leading-none tracking-wide capitalize">
                KamCab
              </h1>
            </div>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8 relative overflow-hidden bg-[#06141B]">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none mix-blend-lighten z-0"
        style={{ backgroundImage: `url('/los cabos.jpg')` }}
      />

      <div className="w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col justify-between min-h-[580px] border relative z-10" style={{ backgroundColor: '#11212D', borderColor: '#253745' }}>
        
        <div className={`p-6 md:p-8 flex flex-col flex-grow ${activeView === 'dashboard' ? 'block' : 'hidden'}`}>
          <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-b pb-4 mb-6" style={{ borderColor: '#253745' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg bg-[#00B4D8] text-[#06141B]">F</div>
              <div>
                <h1 className="text-base font-bold text-white">Frameworks Management System</h1>
                <p className="text-xs" style={{ color: '#9BA8AB' }}>Acceso Actual: <span style={{ color: '#00B4D8' }} className="font-semibold">{currentPermissions.label}</span></p>
              </div>
            </div>

            {/* CONTROL DE PRIVILEGIOS / SELECTOR DE ROL INTERACTIVO PARA PRUEBAS EN VIVO */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center bg-[#06141B] px-3 py-1 rounded-lg border border-[#253745] mr-2">
                <span className="text-[10px] text-[#9BA8AB] uppercase font-bold mr-2">Simular Rol:</span>
                <select 
                  value={userRole} 
                  onChange={(e) => setUserRole(e.target.value)}
                  className="bg-transparent text-xs text-[#00B4D8] font-bold outline-none cursor-pointer"
                >
                  <option value="admin" className="bg-[#11212D] text-white">Administrador (Full)</option>
                  <option value="user" className="bg-[#11212D] text-white">Invitado Limitado</option>
                </select>
              </div>

              <button disabled={!currentPermissions.nuevo} onClick={openCreateModal} className="px-3 py-1.5 rounded-lg text-xs font-bold border disabled:opacity-20 disabled:cursor-not-allowed hover:bg-[#00B4D8]/10 hover:scale-105 active:scale-95 transition-all duration-200" style={{ borderColor: '#00B4D8', color: '#00B4D8' }}>
                + Nuevo Colaborador
              </button>
              <button onClick={() => setActiveView('bitacora')} className="px-3 py-1.5 rounded-lg text-xs font-medium text-white hover:bg-[#34495E] hover:scale-105 active:scale-95 transition-all duration-200" style={{ backgroundColor: '#253745' }}>
                Auditar Bitácora
              </button>
              <button onClick={() => setIsAuthenticated(false)} className="px-3 py-1.5 bg-red-950/40 text-red-400 rounded-lg text-xs font-medium border border-red-900/30 hover:bg-red-900/30 transition-all">
                Log out
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-grow items-start">
            <div className="lg:col-span-8">
              <h2 className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: '#9BA8AB' }}>Instancias Activas</h2>
              <div className="border rounded-xl overflow-hidden max-h-[280px] overflow-y-auto" style={{ backgroundColor: '#06141B', borderColor: '#253745' }}>
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-white text-xs font-bold uppercase border-b sticky top-0" style={{ backgroundColor: '#253745', borderColor: '#4A5C6A' }}>
                      <th className="p-3 pl-4">Nombre Completo del Registro</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: '#253745' }}>
                    {frameworks.map((item) => (
                      <tr 
                        key={item.id} 
                        onClick={() => setSelectedId(item.id)} 
                        className="cursor-pointer transition-all duration-150" 
                        style={{ backgroundColor: selectedId === item.id ? '#00B4D8' : 'transparent', color: selectedId === item.id ? '#06141B' : '#CCD0CF' }}
                      >
                        <td className="p-3.5 pl-4 text-sm">{item.nombre}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-4 border rounded-xl p-4 flex flex-col gap-2.5" style={{ backgroundColor: 'rgba(37, 55, 69, 0.2)', borderColor: '#253745' }}>
              <h3 className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#9BA8AB' }}>Operaciones</h3>
              <button disabled={!currentPermissions.nuevo} onClick={openCreateModal} className="w-full py-2.5 text-xs font-bold uppercase rounded-lg disabled:opacity-20 disabled:cursor-not-allowed disabled:bg-gray-800 disabled:text-gray-500 hover:bg-[#0096B4] hover:scale-[1.02] active:scale-98 transition-all" style={{ backgroundColor: '#00B4D8', color: '#06141B' }}>Nuevo</button>
              <button disabled={!currentPermissions.desplegar} onClick={() => selectedId ? setActiveView('info') : alert('Selecciona una fila primero')} className="w-full py-2.5 text-white text-xs font-bold uppercase rounded-lg border disabled:opacity-20 disabled:cursor-not-allowed disabled:bg-gray-800 disabled:text-gray-500 hover:bg-[#253745] hover:scale-[1.02] active:scale-98 transition-all" style={{ backgroundColor: '#253745', borderColor: '#4A5C6A' }}>Desplegar</button>
              <button disabled={!currentPermissions.editar} onClick={openEditModal} className="w-full py-2.5 text-white text-xs font-bold uppercase rounded-lg border disabled:opacity-20 disabled:cursor-not-allowed disabled:bg-gray-800 disabled:text-gray-500 hover:bg-[#253745] hover:scale-[1.02] active:scale-98 transition-all" style={{ backgroundColor: '#253745', borderColor: '#4A5C6A' }}>Editar</button>
              <button disabled={!currentPermissions.eliminar} onClick={handleDeleteColaborador} className="w-full py-2.5 text-red-400 text-xs font-bold uppercase rounded-lg border disabled:opacity-20 disabled:cursor-not-allowed disabled:bg-gray-800 disabled:text-gray-500 hover:bg-red-500/10 hover:scale-[1.02] active:scale-98 transition-all" style={{ backgroundColor: 'rgba(239, 68, 68, 0.05)', borderColor: 'rgba(239, 68, 68, 0.2)' }}>Eliminar</button>
            </div>
          </div>
        </div>

        {/* VER DETALLE */}
        <div className={`p-6 md:p-8 ${activeView === 'info' ? 'block' : 'hidden'}`}>
          <div className="border-b pb-3 mb-6" style={{ borderColor: '#253745' }}>
            <h2 className="text-lg font-bold text-white">Detalle Estructurado del Colaborador</h2>
          </div>
          <div className="rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 mb-6" style={{ backgroundColor: '#06141B', borderColor: '#253745' }}>
            <div className="flex flex-col"><span className="text-xs font-bold uppercase" style={{ color: '#4A5C6A' }}>Nombre</span><span className="text-sm font-medium text-white">{selectedUser?.nombre}</span></div>
            <div className="flex flex-col"><span className="text-xs font-bold uppercase" style={{ color: '#4A5C6A' }}>Fecha de Nacimiento</span><span className="text-sm font-medium text-white">{selectedUser?.fecha}</span></div>
            <div className="flex flex-col"><span className="text-xs font-bold uppercase" style={{ color: '#4A5C6A' }}>Edad</span><span className="text-sm font-medium text-white">{selectedUser?.edad} años</span></div>
            <div className="flex flex-col"><span className="text-xs font-bold uppercase" style={{ color: '#4A5C6A' }}>E-mail</span><span className="text-sm font-medium" style={{ color: '#00B4D8' }}>{selectedUser?.correo}</span></div>
          </div>
          <div className="flex justify-end"><button onClick={() => setActiveView('dashboard')} className="px-5 py-2 text-xs font-bold uppercase rounded-lg hover:bg-[#0096B4] transition-all" style={{ backgroundColor: '#00B4D8', color: '#06141B' }}>Regresar</button></div>
        </div>

        {/* BITÁCORA */}
        <div className={`p-6 md:p-8 ${activeView === 'bitacora' ? 'block' : 'hidden'}`}>
          <div className="border-b pb-3 mb-6" style={{ borderColor: '#253745' }}>
            <h2 className="text-lg font-bold text-white">Auditoría Interna de Accesos</h2>
          </div>
          <div className="border rounded-xl overflow-hidden mb-6 max-h-[240px] overflow-y-auto" style={{ backgroundColor: '#06141B', borderColor: '#253745' }}>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-white text-xs font-bold uppercase border-b" style={{ backgroundColor: '#253745', borderColor: '#4A5C6A' }}>
                  <th className="p-3 pl-4">Usuario</th>
                  <th className="p-3">Marca de Tiempo</th>
                  <th className="p-3">Entorno</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm" style={{ borderColor: '#253745' }}>
                {mockBitacora.map((log, index) => (
                  <tr key={index} className="text-[#CCD0CF]">
                    <td className="p-3 pl-4 font-medium">{log.nombre}</td>
                    <td className="p-3 text-xs" style={{ color: '#9BA8AB' }}>{log.acceso}</td>
                    <td className="p-3 text-xs font-mono" style={{ color: '#00B4D8' }}>{log.os}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end"><button onClick={() => setActiveView('dashboard')} className="px-5 py-2 text-xs font-bold uppercase rounded-lg hover:bg-[#0096B4] transition-all" style={{ backgroundColor: '#00B4D8', color: '#06141B' }}>Regresar</button></div>
        </div>

        <footer className="px-6 py-3 border-t text-[10px] uppercase font-bold tracking-widest flex justify-between items-center" style={{ backgroundColor: '#06141B', borderColor: '#253745', color: '#4A5C6A' }}>
          <span>Frameworks Admin Platform</span>
          <span>🔒 Entorno Seguro</span>
        </footer>

      </div>

      {/* MODAL (CREAR / EDITAR) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#06141B]/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="border rounded-xl w-full max-w-md p-6 animate-fade-in" style={{ backgroundColor: '#11212D', borderColor: '#4A5C6A' }}>
            <h3 className="text-sm font-bold text-white uppercase border-b pb-2 mb-4" style={{ borderColor: '#253745' }}>
              {modalMode === 'create' ? 'Agregar Registro' : 'Editar Registro'}
            </h3>
            <form onSubmit={handleSaveColaborador} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1" style={{ color: '#9BA8AB' }}>Nombre Completo</label>
                <input 
                  type="text" 
                  value={formNombre}
                  onChange={(e) => setFormNombre(e.target.value)}
                  required 
                  className="w-full px-3 py-2 rounded-lg text-sm bg-[#06141B] border border-[#253745] text-white outline-none focus:border-[#00B4D8]" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase mb-1" style={{ color: '#9BA8AB' }}>Edad</label>
                  <input 
                    type="number" 
                    value={formEdad}
                    onChange={(e) => setFormEdad(e.target.value)}
                    required 
                    className="w-full px-3 py-2 rounded-lg text-sm bg-[#06141B] border border-[#253745] text-white outline-none focus:border-[#00B4D8]" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase mb-1" style={{ color: '#9BA8AB' }}>Fecha de Nacimiento</label>
                  <input 
                    type="text" 
                    placeholder="DD-MM-AAAA"
                    value={formFecha}
                    onChange={(e) => setFormFecha(e.target.value)}
                    required 
                    className="w-full px-3 py-2 rounded-lg text-sm bg-[#06141B] border border-[#253745] text-white outline-none focus:border-[#00B4D8]" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1" style={{ color: '#9BA8AB' }}>Correo Electrónico</label>
                <input 
                  type="email" 
                  value={formCorreo}
                  onChange={(e) => setFormCorreo(e.target.value)}
                  required 
                  className="w-full px-3 py-2 rounded-lg text-sm bg-[#06141B] border border-[#253745] text-white outline-none focus:border-[#00B4D8]" 
                />
              </div>
              <div className="flex justify-end gap-2 border-t pt-3 mt-2" style={{ borderColor: '#253745' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-3 py-1.5 text-xs text-white uppercase font-bold rounded-lg hover:bg-[#34495E]" style={{ backgroundColor: '#253745' }}>
                  Cancelar
                </button>
                <button type="submit" className="px-4 py-1.5 text-xs font-bold uppercase rounded-lg hover:bg-[#0096B4]" style={{ backgroundColor: '#00B4D8', color: '#06141B' }}>
                  {modalMode === 'create' ? 'Guardar' : 'Actualizar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
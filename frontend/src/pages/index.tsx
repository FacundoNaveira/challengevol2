import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

type Contact = {
  id: string;
  nombre: string;
  email: string;
};

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  
  // Form State
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const API_URL = 'http://localhost:3001/contacts';

  const router = useRouter();

  // Fetch contacts
  const fetchContacts = async (query = '') => {
    try {
      const res = await fetch(`${API_URL}?search=${query}`, {
        credentials: 'include'
      });
      if (res.status === 401) {
        router.push('/login');
        return;
      }
      if (!res.ok) throw new Error('Backend returned an error');
      const data = await res.json();
      setContacts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error fetching contacts:', err);
      setContacts([]); // Prevent crash
    }
  };

  useEffect(() => {
    fetchContacts(search);
  }, [search]);

  // Open modal
  const openModal = (contact?: Contact) => {
    setError('');
    if (contact) {
      setEditingContact(contact);
      setNombre(contact.nombre);
      setEmail(contact.email);
    } else {
      setEditingContact(null);
      setNombre('');
      setEmail('');
    }
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setNombre('');
      setEmail('');
      setEditingContact(null);
      setError('');
    }, 200);
  };

  // Handle Save
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const payload = { nombre, email };
    const method = editingContact ? 'PATCH' : 'POST';
    const url = editingContact ? `${API_URL}/${editingContact.id}` : API_URL;

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        credentials: 'include'
      });

      const data = await res.json();

      if (!res.ok) {
        // Backend validation errors (Class Validator)
        const msg = Array.isArray(data.message) ? data.message[0] : data.message;
        setError(msg || 'Ocurrió un error al guardar');
        setIsLoading(false);
        return;
      }

      await fetchContacts(search);
      closeModal();
    } catch (err) {
      setError('Error de red. Asegúrate de que el backend esté corriendo.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Delete
  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este contacto?')) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE', credentials: 'include' });
      fetchContacts(search);
    } catch (err) {
      console.error('Error deleting contact', err);
    }
  };

  // Handle Logout
  const handleLogout = async () => {
    await fetch('http://localhost:3001/auth/logout', { method: 'POST', credentials: 'include' });
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a] text-white p-6 font-sans selection:bg-purple-500 selection:text-white">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
              Gestión de Contactos
            </h1>
            <p className="text-gray-400 mt-2">Mantén tu red organizada y accesible.</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => openModal()}
              className="group relative px-6 py-3 font-semibold text-white rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
              Nuevo Contacto
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-3 font-medium text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-red-500/30 rounded-xl transition-all"
            >
              Salir
            </button>
          </div>
        </header>

        {/* Search */}
        <div className="relative mb-8 group">
          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-gray-400 group-focus-within:text-purple-400 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <input
            type="text"
            className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 focus:bg-white/10 outline-none transition-all duration-300 placeholder-gray-500 shadow-inner backdrop-blur-sm"
            placeholder="Buscar por nombre o email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Contacts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contacts.length === 0 ? (
            <div className="col-span-full py-16 text-center text-gray-400 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-md border-dashed">
              <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
              <p className="text-xl font-medium">No se encontraron contactos</p>
            </div>
          ) : (
            contacts.map((contact) => (
              <div
                key={contact.id}
                className="group relative overflow-hidden bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/30 rounded-3xl p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_-15px_rgba(168,85,247,0.3)]"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-purple-500/20 transition-all duration-500"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-purple-300 rounded-xl flex items-center justify-center font-bold text-xl mb-4 ring-1 ring-white/10">
                    {contact.nombre.charAt(0).toUpperCase()}
                  </div>
                  <h3 className="text-xl font-bold mb-1 line-clamp-1">{contact.nombre}</h3>
                  <p className="text-gray-400 text-sm mb-6 flex items-center gap-2 line-clamp-1">
                    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                    {contact.email}
                  </p>
                  
                  <div className="flex gap-3 pt-4 border-t border-white/10">
                    <button
                      onClick={() => openModal(contact)}
                      className="flex-1 py-2 text-sm font-medium bg-white/5 hover:bg-purple-500/20 text-gray-300 hover:text-purple-300 rounded-lg transition-colors border border-transparent hover:border-purple-500/30"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(contact.id)}
                      className="flex-1 py-2 text-sm font-medium bg-white/5 hover:bg-red-500/20 text-gray-300 hover:text-red-300 rounded-lg transition-colors border border-transparent hover:border-red-500/30"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={closeModal}></div>
          <div className="relative bg-[#1e1e2f] border border-white/10 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-[fadeIn_0.3s_ease-out]">
            {/* Modal header gradient */}
            <div className="h-2 bg-gradient-to-r from-purple-500 to-pink-500"></div>
            
            <div className="p-8">
              <h2 className="text-2xl font-bold mb-6">
                {editingContact ? 'Editar Contacto' : 'Nuevo Contacto'}
              </h2>
              
              <form onSubmit={handleSave} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Nombre Completo</label>
                  <input
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder-gray-600"
                    placeholder="Ej. Juan Pérez"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-black/30 border border-white/10 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder-gray-600"
                    placeholder="ejemplo@correo.com"
                  />
                </div>
                
                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3 animate-[shake_0.5s_ease-in-out]">
                    <svg className="w-5 h-5 text-red-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    <p className="text-sm text-red-300 leading-tight">{error}</p>
                  </div>
                )}
                
                <div className="pt-4 flex gap-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 px-4 py-3 font-medium text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 px-4 py-3 font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl shadow-lg shadow-purple-500/30 transition-all hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
                  >
                    {isLoading ? (
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      editingContact ? 'Guardar Cambios' : 'Crear Contacto'
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          50% { transform: translateX(5px); }
          75% { transform: translateX(-5px); }
        }
      `}} />
    </div>
  );
}

import { useState, useEffect} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

export default function App() {
  const url = 'http://localhost:4000/api/health';

  // Estados del ciclo de vida
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);

  //efecto que se ejecuta una sola vez al cargar el componente
  useEffect(() =>{
    const checkServerHealth = async () => {
      try {
        setLoading(true);
        const response = await fetch(url);

        //verificar response
        if (!response.ok){
          throw new Error(`Error HTTP:${response.status}`);
        }

        const result = await response.json();
        setData(result);
      }catch(err){
        setError(err.message);
      }finally {
        setLoading(false);
      }
    };

    checkServerHealth();
  }, []);

  return(
    
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-gray-800 text-white p-6 rounded-2xl shadow-xl space-y-5 border border-rose-800">
        {/* Encabezado */}
      
        <div className="flex items-center justify-between border-b-3 border-gray-300 py-4 ">
          <div>
            <h1 className="text-2xl font-bold text-rose-500">
            KronoFlow
            </h1>
            <p className="text-xs m-u-1"> Testing conection to API</p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
              loading
                ? 'bg-sky-700 text-sky-100'
                : error
                ? 'bg-red-500/10 text-red-400'
                : 'bg-emerald-500/10 text-emerald-200'
            }` }
          >
            {loading ? 'Connecting...' : error ? 'Disconnected' : 'Online'}
          </span>
        </div>


        {/* dinamic content*/}
        {loading && (
          <p className="text-sm text-slate-400 animate-pulse text-center py-4">
            Consulting {url}...
          </p>
        )}

        {error && (
          <div className="bg-red-950/50 border border-red-900/50 rounded-lg p-4 text-sm text-red-300">
            <p>Cant connect to the server</p>
            <p>{error}</p>
          </div>
        )}

        {data && !loading && (
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
              <span>Status</span>
              <span>{data.status}</span>
            </div>

            <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
              <span>Services</span>
              <span>{data.service}</span>
            </div>

            <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 space-y-1">
              <span>Server Timestamp</span>
              <span> {new Date(data.timestamp).toLocaleString()} </span>
            </div>
          </div>
        )}
      </div>
    </div>

  );
}

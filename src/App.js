import React, { useState, useEffect } from 'react';

// --- CONFIGURATION ---
// Define the available trips here
const TRIP_OPTIONS = [
  { id: "walsh", label: "From Home to Walsh Bay", routeDisplay: "324 / 325", stopId: "201076", routes: ["324", "325"] },
  { id: "townhall_watsons", label: "From Town Hall", routeDisplay: "324 / 325", stopId: "2000425", routes: ["324", "325"] },
  { id: "townhall_bondi", label: "From Town Hall to Bondi Jct", routeDisplay: "389", stopId: "2000249", routes: ["389"] },
  { id: "pyrmont", label: "From Home to Pyrmont", routeDisplay: "389", stopId: "202169", routes: ["389"] },
  { id: "bondi", label: "From Home to Bondi Jct", routeDisplay: "389", stopId: "202171", routes: ["389"] }
];

// 👇 PASTE YOUR API KEY INSIDE THE QUOTES BELOW 👇
const SAVED_API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJoM0FKdEh2N2VHd0FXUzJhNHRqM2pOYVRoMW9lYktJMzVnc0Q4SWVsMC1JIiwiaWF0IjoxNzY4MzYxMzEyfQ.j711AwIyt-ZBrcwV_sxSPTzMyBtfTn3NwdKXkcxyobw"; 

// --- INTERNAL ICONS (No Dependencies Needed) ---
const Icon = ({ name, size = 20, className = "" }) => {
  // We define the SVG paths here to keep the code clean and dependency-free
  const getPaths = () => {
    switch (name) {
      case 'mapPin':
        return (
          <>
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </>
        );
      case 'settings':
        return (
          <>
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.52a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
          </>
        );
      case 'refresh':
        return (
          <>
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
            <path d="M3 21v-5h5" />
          </>
        );
      case 'alert':
        return (
          <>
            <circle cx="12" cy="12" r="10" />
            <line x1="12" x2="12" y1="8" y2="12" />
            <line x1="12" x2="12.01" y1="16" y2="16" />
          </>
        );
      case 'check':
        return (
          <>
            <circle cx="12" cy="12" r="10" />
            <path d="m9 12 2 2 4-4" />
          </>
        );
      case 'cloudOff':
        return (
          <>
            <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
            <path d="M12 12v9" />
            <path d="m8 17 4 4 4-4" />
          </>
        );
      case 'chevronDown':
        return (
          <path d="m6 9 6 6 6-6"/>
        );
      default:
        return null;
    }
  };

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      {getPaths()}
    </svg>
  );
};

// Helper Component for the smaller list items
const SmallBusCard = ({ bus }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-sm">
        {bus.route}
      </div>
      <div>
        <div className="text-sm font-bold text-slate-600">Arrives {bus.time}</div>
      </div>
    </div>
    <div className="text-right">
      <div>
        {bus.minutes === 0 ? (
          <span className="text-xl font-black text-slate-800">Now</span>
        ) : (
          <>
            <span className="text-xl font-black text-slate-800">{bus.minutes}</span>
            <span className="text-xs font-bold text-slate-400 ml-1">min</span>
          </>
        )}
      </div>
      {bus.isRealTime && bus.delayStatus && (
         <div className="text-[10px] font-bold text-slate-500">
           {bus.delayStatus}
         </div>
      )}
    </div>
  </div>
);

export default function App() {
  const [apiKey, setApiKey] = useState(SAVED_API_KEY);
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [viewSettings, setViewSettings] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [currentTrip, setCurrentTrip] = useState(TRIP_OPTIONS[0]); // Default to Walsh Bay
  const [stopName, setStopName] = useState(`Stop ${TRIP_OPTIONS[0].stopId}`); 

  const loadDemoData = () => {
    setLoading(true);
    setError('');
    // Mock smart stop names based on selection
    const mockNames = {
      "walsh": "Craigend St after Neild Ave",
      "townhall_watsons": "Park St, Stand K",
      "townhall_bondi": "Park St, Stand H",
      "bondi": "Glenmore Rd near Oxford St",
      "pyrmont": "Glenmore Rd near Oxford St"
    };
    setStopName(mockNames[currentTrip.id] || "Unknown Stop"); 
    
    // Determine the mock destination based on trip ID
    let mockDest = "Destination";
    switch (currentTrip.id) {
      case "walsh": mockDest = "Walsh Bay"; break;
      case "townhall_watsons": mockDest = "Watsons Bay"; break;
      case "townhall_bondi": mockDest = "Bondi Jct"; break;
      case "pyrmont": mockDest = "Pyrmont"; break;
      case "bondi": mockDest = "Bondi Jct"; break;
      default: mockDest = "City";
    }

    setTimeout(() => {
      const now = new Date();
      // Generate realistic route numbers based on the selected trip
      const r1 = currentTrip.routes[0];
      const r2 = currentTrip.routes.length > 1 ? currentTrip.routes[1] : currentTrip.routes[0];
      
      const demoBuses = [
        { route: r1, dest: mockDest, minutes: 0, time: new Date(now.getTime()).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}), isRealTime: false },
        { route: r2, dest: mockDest, minutes: 18, time: new Date(now.getTime() + 18 * 60000).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}), isRealTime: false },
        { route: r1, dest: mockDest, minutes: 29, time: new Date(now.getTime() + 29 * 60000).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}), isRealTime: false },
        { route: r2, dest: mockDest, minutes: 42, time: new Date(now.getTime() + 42 * 60000).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}), isRealTime: false }
      ];
      setBuses(demoBuses);
      setLastUpdated(new Date());
      setLoading(false);
    }, 600);
  };

  const fetchRealData = async () => {
    if (!apiKey) { loadDemoData(); return; }
    setLoading(true);
    setError('');

    try {
      const targetUrl = `https://api.transport.nsw.gov.au/v1/tp/departure_mon?outputFormat=rapidJSON&coordOutputFormat=EPSG:4326&mode=direct&type_dm=stop&name_dm=${currentTrip.stopId}&departureMonitorMacro=true&TfNSWDM=true&version=10.2.1.42`;
      const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(targetUrl)}`;
      const res = await fetch(proxyUrl, { headers: { 'Authorization': `apikey ${apiKey}`, 'Accept': 'application/json' }});
      if (!res.ok) { if (res.status === 401 || res.status === 403) throw new Error("API Key rejected. Check permissions."); throw new Error(`Transport NSW Error: ${res.status}`); }

      const data = await res.json();
      if (data.locations && data.locations.length > 0) setStopName(data.locations[0].name);

      const events = data.stopEvents || [];
      const nextBuses = events
        .filter(e => currentTrip.routes.includes(e.transportation.disassembledName))
        .map(e => {
          const planned = new Date(e.departureTimePlanned);
          const estimated = e.departureTimeEstimated ? new Date(e.departureTimeEstimated) : planned;
          const now = new Date();
          const diff = Math.max(0, Math.round((estimated - now) / 60000));
          let delayStatus = null;
          if (e.departureTimeEstimated) {
             const delayMinutes = Math.round((estimated - planned) / 60000);
             if (delayMinutes > 0) delayStatus = `${delayMinutes} min late`;
             else if (delayMinutes < 0) delayStatus = `${Math.abs(delayMinutes)} min early`;
             else delayStatus = "On time";
          }
          return {
            route: e.transportation.disassembledName,
            dest: e.transportation.destination.name,
            minutes: diff,
            time: estimated.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
            isRealTime: !!e.departureTimeEstimated,
            delayStatus
          };
        })
        .sort((a, b) => a.minutes - b.minutes)
        .slice(0, 4);

      setBuses(nextBuses);
      setLastUpdated(new Date());
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to connect");
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch when API key changes OR when the trip selection changes
  useEffect(() => {
    fetchRealData();
    const interval = setInterval(fetchRealData, 30000); 
    return () => clearInterval(interval);
  }, [apiKey, currentTrip]); 

  const handleTripChange = (e) => {
    const selected = TRIP_OPTIONS.find(t => t.id === e.target.value);
    setCurrentTrip(selected);
    // Reset stop name temporarily while loading new one
    setStopName(`Loading Stop ${selected.stopId}...`);
  };

  const getBgColor = (mins) => {
    if (mins === undefined) return "bg-slate-100";
    if (mins <= 5) return "bg-red-500 text-white shadow-red-200 shadow-xl";
    if (mins <= 10) return "bg-amber-400 text-slate-900 shadow-amber-200 shadow-lg";
    return "bg-emerald-500 text-white shadow-emerald-200 shadow-lg";
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col items-center p-6 transition-all duration-300">
      
      {/* HEADER WITH DROPDOWN */}
      <div className="w-full max-w-md mb-8">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            {/* Styled Dropdown Container */}
            <div className="relative group">
               <select 
                  value={currentTrip.id} 
                  onChange={handleTripChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
               >
                 {TRIP_OPTIONS.map(trip => (
                   <option key={trip.id} value={trip.id}>{trip.routeDisplay} - {trip.label}</option>
                 ))}
               </select>
               
               {/* Visual Header that acts as dropdown trigger */}
               <div className="flex items-center gap-2 cursor-pointer group-hover:opacity-80 transition-opacity">
                  <h1 className="text-3xl font-black tracking-tighter text-slate-900 leading-none">
                    {currentTrip.routeDisplay}<br/>
                    <span className="text-2xl">{currentTrip.label}</span>
                  </h1>
                  <Icon name="chevronDown" size={24} className="text-slate-300 mt-2" />
               </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 mt-2 uppercase tracking-wider">
              <Icon name="mapPin" size={12} /> <span className="truncate max-w-[200px]">{stopName}</span>
            </div>
          </div>

          <button onClick={() => setViewSettings(!viewSettings)} className={`p-3 ml-4 rounded-full transition-all ${viewSettings ? 'bg-blue-100 text-blue-600' : 'bg-white text-slate-400 shadow-sm hover:shadow-md'}`}>
            <Icon name="settings" size={20} />
          </button>
        </div>
      </div>

      {viewSettings && (
        <div className="w-full max-w-md bg-white rounded-2xl p-5 shadow-xl shadow-slate-200/50 mb-6 border border-slate-100 animate-in fade-in slide-in-from-top-2">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">API Configuration</label>
          <input type="password" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="Paste TfNSW API Key here..." className="w-full bg-slate-100 p-3 rounded-xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
          <div className="mt-4 flex gap-2">
             <a href="https://opendata.transport.nsw.gov.au/applications" target="_blank" rel="noreferrer" className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg text-xs font-bold text-center hover:bg-blue-100 transition-colors">Get Key</a>
             <button onClick={() => setApiKey('')} className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600">Clear</button>
          </div>
        </div>
      )}

      <div className="w-full max-w-md space-y-4">
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 text-sm font-medium border border-red-100">
            <Icon name="alert" size={18} /> {error}
          </div>
        )}

        {buses.length > 0 ? (
          <button onClick={fetchRealData} className={`w-full text-left relative overflow-hidden rounded-[2rem] p-6 transition-all active:scale-95 ${getBgColor(buses[0].minutes)}`}>
            {buses[0].isRealTime && (
              <div className="absolute top-4 left-6 flex items-center gap-1.5 bg-black/10 backdrop-blur-md px-2 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                <span className="text-[10px] font-bold text-white/90 tracking-wide">GPS</span>
              </div>
            )}
            <div className="flex items-center justify-between gap-4 mt-6">
              <div className="flex flex-col items-start">
                <span className="inline-block px-3 py-1 rounded-lg bg-white/20 backdrop-blur-md font-bold text-sm mb-2">{buses[0].route}</span>
                <div className="text-xl font-medium opacity-90 leading-tight max-w-[150px]">To {buses[0].dest}</div>
                <div className="text-sm font-medium opacity-75 mt-1">Arrives {buses[0].time}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="flex items-baseline justify-end gap-1">
                  {buses[0].minutes === 0 ? (
                    <span className="text-7xl font-black tracking-tighter">Now</span>
                  ) : (
                    <>
                      <span className="text-7xl font-black tracking-tighter">{buses[0].minutes}</span>
                      <span className="text-2xl font-bold opacity-80">min</span>
                    </>
                  )}
                </div>
                {buses[0].isRealTime && buses[0].delayStatus && (
                  <div className="text-sm font-bold opacity-80 mt-[-4px]">{buses[0].delayStatus}</div>
                )}
              </div>
            </div>
          </button>
        ) : (
          !loading && !error && (
            <div className="h-64 flex flex-col items-center justify-center bg-white rounded-[2rem] border-2 border-dashed border-slate-200 text-slate-400">
              <p className="font-medium">No {currentTrip.routeDisplay} Found</p>
            </div>
          )
        )}

        {buses.length > 1 && <SmallBusCard bus={buses[1]} />}
        {buses.length > 2 && <SmallBusCard bus={buses[2]} />}
        {buses.length > 3 && <SmallBusCard bus={buses[3]} />}
      </div>

      <div className="w-full max-w-md mt-8 flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          {apiKey ? (
            <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
              <Icon name="check" size={12} /> <span className="text-[10px] font-bold tracking-wide">LIVE FEED</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
              <Icon name="cloudOff" size={12} /> <span className="text-[10px] font-bold tracking-wide">DEMO MODE</span>
            </div>
          )}
          {lastUpdated && <span className="text-[10px] text-slate-400 font-medium">Updated {lastUpdated.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit', second:'2-digit'})}</span>}
        </div>
        <button onClick={fetchRealData} disabled={loading} className="p-2 rounded-full text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50">
          <Icon name="refresh" size={18} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>
    </div>
  );
}
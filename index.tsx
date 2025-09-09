import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleGenAI, Chat } from "@google/genai";

// --- DATA FROM IMAGES ---
const schedule = [
    // SALA 1
    { location: 'SALA 1', day: 'LUNEDI', time: '17:00-17:55', name: 'ACROBATICA AEREA', level: 'JUNIOR base', instructor: 'Federica' },
    { location: 'SALA 1', day: 'LUNEDI', time: '18:00-18:55', name: 'ACROBATICA AEREA', level: 'TEEN base', instructor: 'Federica' },
    { location: 'SALA 1', day: 'LUNEDI', time: '19:10-20:10', name: 'MODERN JAZZ', level: 'dalla 3a superiore in poi', instructor: 'Agata' },
    { location: 'SALA 1', day: 'MARTEDI', time: '17:00-17:55', name: 'HIP HOP', level: 'SCUOLE ELEMENTARI', instructor: 'Mattia' },
    { location: 'SALA 1', day: 'MARTEDI', time: '18:00-18:55', name: 'HIP HOP', level: 'MEDIE E SUPERIORI', instructor: 'Mattia' },
    { location: 'SALA 1', day: 'MERCOLEDI', time: '16:50-17:50', name: 'ACROBATICA AEREA', level: 'JUNIOR intermedio', instructor: 'Federica' },
    { location: 'SALA 1', day: 'GIOVEDI', time: '11:30-12:30', name: 'GINNASTICA ANTALGICA POSTURALE', level: '', instructor: 'Gabriella' },
    { location: 'SALA 1', day: 'GIOVEDI', time: '18:00-18:55', name: 'DANZA CLASSICA', level: 'JUNIOR base', instructor: 'Maura' },
    { location: 'SALA 1', day: 'GIOVEDI', time: '19:00-20:00', name: 'DANZA CLASSICA', level: 'ADULTI base', instructor: 'Maura' },
    { location: 'SALA 1', day: 'GIOVEDI', time: '19:15-20:15', name: 'VIDEODANCE', level: 'AVANZATO', instructor: 'Sofia' },
    { location: 'SALA 1', day: 'VENERDI', time: '17:00-17:55', name: 'HIP HOP', level: '1-3 ELEMENTARE', instructor: 'Angelica' },
    { location: 'SALA 1', day: 'VENERDI', time: '18:00-18:55', name: 'HIP HOP', level: '4 ELEMENTARE - 2 MEDIA', instructor: 'Lara' },
    { location: 'SALA 1', day: 'VENERDI', time: '19:00-20:00', name: 'HIP HOP', level: 'DALLA 3 MEDIA IN POI', instructor: 'Lara' },
    // SALA 2
    { location: 'SALA 2', day: 'LUNEDI', time: '10:00-10:55', name: 'PILATES', level: '', instructor: 'Sonia' },
    { location: 'SALA 2', day: 'LUNEDI', time: '16:30-17:15', name: 'DANZA PROPEDEUTICA', level: '4/5 ANNI', instructor: 'Agata' },
    { location: 'SALA 2', day: 'LUNEDI', time: '17:20-18:10', name: 'DANZA MODERNA', level: '1-2 elementare', instructor: 'Agata' },
    { location: 'SALA 2', day: 'LUNEDI', time: '18:15-19:10', name: 'MODERN JAZZ', level: 'dalla 3 media alla 2 superiore', instructor: 'Agata' },
    { location: 'SALA 2', day: 'LUNEDI', time: '19:15-20:10', name: 'PILATES', level: '', instructor: 'Sonia' },
    { location: 'SALA 2', day: 'MARTEDI', time: '17:00-17:55', name: 'DANZA MODERNA', level: '3-4-5 elementare', instructor: 'Agata' },
    { location: 'SALA 2', day: 'MARTEDI', time: '18:00-18:55', name: 'MODERN JAZZ', level: '1-2 media', instructor: 'Agata' },
    { location: 'SALA 2', day: 'MARTEDI', time: '19:00-19:55', name: 'BODYTONIC', level: '', instructor: 'Elisabetta' },
    { location: 'SALA 2', day: 'MARTEDI', time: '20:00-20:55', name: 'PILATES', level: '', instructor: 'Sonia' },
    { location: 'SALA 2', day: 'MERCOLEDI', time: '17:00-17:50', name: 'DANZA MODERNA', level: '1-2 elementare', instructor: 'Agata' },
    { location: 'SALA 2', day: 'MERCOLEDI', time: '18:00-18:55', name: 'MODERN JAZZ', level: 'SCUOLE SUPERIORI E ADULTI', instructor: 'Agata' },
    { location: 'SALA 2', day: 'MERCOLEDI', time: '19:00-19:55', name: 'PILATES', level: '', instructor: 'Agata' },
    { location: 'SALA 2', day: 'MERCOLEDI', time: '20:15-21:45', name: 'MODERN JAZZ', level: 'AVANZATO', instructor: 'Sara' },
    { location: 'SALA 2', day: 'GIOVEDI', time: '11:30-12:30', name: 'GINNASTICA PRE E POST PARTO', level: '', instructor: 'Gabriella' },
    { location: 'SALA 2', day: 'GIOVEDI', time: '16:30-17:00', name: 'DANZA BABY', level: '3 ANNI', instructor: 'Agata' },
    { location: 'SALA 2', day: 'GIOVEDI', time: '17:00-17:55', name: 'DANZA MODERNA', level: '3-4-5 elementare', instructor: 'Agata' },
    { location: 'SALA 2', day: 'GIOVEDI', time: '18:00-18:55', name: 'MODERN JAZZ', level: 'TEEN (scuole medie)', instructor: 'Agata' },
    { location: 'SALA 2', day: 'GIOVEDI', time: '19:00-19:55', name: 'CIRCUIT TRAINING', level: '', instructor: 'Roberta' },
    { location: 'SALA 2', day: 'GIOVEDI', time: '20:00-21:00', name: 'TANGO ARGENTINO', level: 'INTERMEDIO', instructor: 'Elisa Y Fabio' },
    { location: 'SALA 2', day: 'GIOVEDI', time: '20:45-21:45', name: 'TANGO ARGENTINO', level: 'BASE', instructor: 'Elisa Y Fabio' },
    { location: 'SALA 2', day: 'VENERDI', time: '17:30-18:55', name: 'MUSICAL', level: 'SENIOR', instructor: 'Sara' },
    { location: 'SALA 2', day: 'VENERDI', time: '19:00-19:55', name: 'PILATES', level: '', instructor: 'Sara' },
    // SALA 3
    { location: 'SALA 3', day: 'MARTEDI', time: '19:30-21:30', name: 'KARATE', level: '', instructor: 'Amos' },
    { location: 'SALA 3', day: 'MERCOLEDI', time: '18:00-19:30', name: 'MUSICAL', level: 'JUNIOR', instructor: 'Sara' },
    { location: 'SALA 3', day: 'VENERDI', time: '19:30-21:30', name: 'KARATE', level: '', instructor: 'Amos' },
    // Sede DE AMICIS
    { location: 'Sede DE AMICIS', day: 'MARTEDI', time: '20:15-21:15', name: 'BODYTONIC', level: '', instructor: 'Elisabetta' },
    // Sede PASCOLI
    { location: 'Sede PASCOLI', day: 'MERCOLEDI', time: '18:30-19:30', name: 'ACROBATICA AEREA', level: 'TEEN intermedio', instructor: 'Federica' },
    { location: 'Sede PASCOLI', day: 'MERCOLEDI', time: '19:15-20:45', name: 'ACROBATICA AEREA', level: 'ADULTI', instructor: 'Federica' },
];

const prices = {
    danza: [
        { type: 'MONOSETTIMANALE DA 1 ORA', monthly: 40, septJan: 181, febMay: 148, septMay: 311, single: 15 },
        { type: 'BISETTIMANALE DA 1 ORA', monthly: 55, septJan: 252, febMay: 205, septMay: 432, single: null },
        { type: 'MONOSETTIMANALE DA 1 ORA E MEZZA', monthly: 45, septJan: 205, febMay: 167, septMay: 351, single: 20 },
        { type: 'MONO DA 1 ORA + MONO DA 1 ORA E MEZZA', monthly: 60, septJan: 276, febMay: 224, septMay: 473, single: null },
        { type: 'TRISETTIMANALE DA 1 ORA', monthly: 65, septJan: 300, febMay: 243, septMay: 513, single: null },
        { type: 'MONOSETTIMANALE AEREA ADULTI', monthly: 75, septJan: 338, febMay: 276, septMay: 581, single: 30 },
        { type: 'MONOSETTIMANALE AEREA TEEN', monthly: 55, septJan: 252, febMay: 205, septMay: 432, single: 25 },
    ],
    fitness: [
        { type: 'MONOSETTIMANALE', monthly: 35, septJan: 157, febMay: 128, septMay: 270, single: 15 },
        { type: 'BISETTIMANALE', monthly: 45, septJan: 205, febMay: 167, septMay: 351, single: null },
        { type: 'OPEN', monthly: 55, septJan: 252, febMay: 205, septMay: 391, single: null },
    ]
};

const locations = ['Tutte', ...Array.from(new Set(schedule.map(c => c.location)))];
const days = ['Tutti', 'LUNEDI', 'MARTEDI', 'MERCOLEDI', 'GIOVEDI', 'VENERDI'];

// --- HELPER FUNCTIONS ---
const formatDataForAI = () => {
    let context = "Sei un assistente virtuale per la 'Live Life Academy'. Il tuo compito è rispondere alle domande degli utenti in modo amichevole e preciso, utilizzando solo le informazioni fornite di seguito. Parla in italiano.\n\n";

    context += "### Orario dei Corsi ###\n";
    schedule.forEach(c => {
        context += `- Sede: ${c.location}, Giorno: ${c.day}, Orario: ${c.time}, Corso: ${c.name}, Livello: ${c.level || 'Tutti'}, Istruttore: ${c.instructor}\n`;
    });

    context += "\n### Tariffe Corsi Danza ###\n";
    prices.danza.forEach(p => {
        context += `- Tipo: ${p.type}, Mensile: €${p.monthly}, Sett-Gen: €${p.septJan}, Feb-Mag: €${p.febMay}, Sett-Mag: €${p.septMay}, Lezione singola: ${p.single ? `€${p.single}` : 'N/D'}\n`;
    });
    
    context += "\n### Tariffe Corsi Fitness ###\n";
    prices.fitness.forEach(p => {
        context += `- Tipo: ${p.type}, Mensile: €${p.monthly}, Sett-Gen: €${p.septJan}, Feb-Mag: €${p.febMay}, Sett-Mag: €${p.septMay}, Lezione singola: ${p.single ? `€${p.single}` : 'N/D'}\n`;
    });

    context += "\nInformazioni aggiuntive: Quota di iscrizione stagionale: €35. Prenotazione obbligatoria per chi ha abbonamento mensile. Rispondi in modo conciso e chiaro."
    return context;
};

// --- COMPONENTS ---

const Header = () => (
    <header className="header">
        <h1>LIVE <span>LIFE</span> ACADEMY</h1>
        <p>Dashboard Interattiva dei Corsi</p>
    </header>
);

const Filters = ({ selectedDay, setSelectedDay, selectedLocation, setSelectedLocation }) => (
    <div className="section filters">
        <label htmlFor="day-filter">Filtra per giorno:</label>
        <select id="day-filter" value={selectedDay} onChange={e => setSelectedDay(e.target.value)}>
            {days.map(day => <option key={day} value={day}>{day}</option>)}
        </select>
        <label htmlFor="location-filter">Filtra per sede:</label>
        <select id="location-filter" value={selectedLocation} onChange={e => setSelectedLocation(e.target.value)}>
            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
        </select>
    </div>
);

const ClassCard = ({ cls }) => (
    <div className="class-card">
        <h4>{cls.name}</h4>
        <p><strong>Orario:</strong> {cls.time}</p>
        {cls.level && <p><strong>Livello:</strong> {cls.level}</p>}
        <p><strong>Sede:</strong> {cls.location}</p>
        <p><strong>Istruttore:</strong> {cls.instructor}</p>
    </div>
);

const ScheduleView = ({ selectedDay, selectedLocation }) => {
    const filteredSchedule = schedule.filter(cls => 
        (selectedDay === 'Tutti' || cls.day === selectedDay) &&
        (selectedLocation === 'Tutte' || cls.location === selectedLocation)
    );

    const displayDays = selectedDay === 'Tutti' ? days.slice(1) : [selectedDay];

    return (
        <div className="section">
            <h2>Orario Corsi</h2>
            <div className="schedule-grid">
                {displayDays.map(day => {
                    const classesForDay = filteredSchedule.filter(cls => cls.day === day);
                    return (
                        <div key={day} className="day-column">
                            <h3>{day}</h3>
                            {classesForDay.length > 0 ? (
                                classesForDay.map((cls, index) => <ClassCard key={`${day}-${index}`} cls={cls} />)
                            ) : (
                                <p className="no-classes">Nessun corso in questo giorno con i filtri attuali.</p>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const PricingTable = ({ title, data }) => (
    <div>
        <h3>{title}</h3>
        <div className="pricing-table-container">
            <table className="pricing-table">
                <thead>
                    <tr>
                        <th>Tipo Corso</th>
                        <th>Mensile</th>
                        <th>Sett-Gen (-5%)</th>
                        <th>Feb-Mag (-5%)</th>
                        <th>Sett-Mag (-10%)</th>
                        <th>Singola</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((p, index) => (
                        <tr key={index}>
                            <td>{p.type}</td>
                            <td>€{p.monthly}</td>
                            <td>€{p.septJan}</td>
                            <td>€{p.febMay}</td>
                            <td>€{p.septMay}</td>
                            <td>{p.single ? `€${p.single}` : '-'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const PricingView = () => (
    <div className="section">
        <h2>Tariffe Corsi 2025/26</h2>
        <div className="pricing-tables">
            <PricingTable title="Tariffe Danza" data={prices.danza} />
            <PricingTable title="Tariffe Fitness" data={prices.fitness} />
        </div>
    </div>
);

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatRef = useRef<Chat | null>(null);
    const chatBodyRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (isOpen) {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            chatRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: { systemInstruction: formatDataForAI() },
            });
            setMessages([{ role: 'ai', text: 'Ciao! Come posso aiutarti con i corsi della Live Life Academy?' }]);
        }
    }, [isOpen]);
    
    useEffect(() => {
        if (chatBodyRef.current) {
            chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
        }
    }, [messages]);

    const sendMessage = async () => {
        if (!input.trim() || !chatRef.current || isLoading) return;
        
        const userMessage = { role: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const stream = await chatRef.current.sendMessageStream({ message: input });
            setIsLoading(false);
            
            let aiResponse = '';
            setMessages(prev => [...prev, { role: 'ai', text: '' }]);

            for await (const chunk of stream) {
                aiResponse += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1].text = aiResponse;
                    return newMessages;
                });
            }
        } catch (error) {
            console.error("Error sending message:", error);
            setIsLoading(false);
            setMessages(prev => [...prev, { role: 'ai', text: 'Oops, qualcosa è andato storto. Riprova.' }]);
        }
    };

    return (
        <>
            <button className="chatbot-fab" onClick={() => setIsOpen(!isOpen)} aria-label="Apri chat assistente">
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M14 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-2.5a2 2 0 0 0-1.6.8L8 14.333 6.1 11.8a2 2 0 0 0-1.6-.8H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM2 0a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2.5a1 1 0 0 1 .8.4l1.9 2.533a1 1 0 0 0 1.6 0l1.9-2.533a1 1 0 0 1 .8-.4H14a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z"/>
                    <path d="M5 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0m4 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/>
                </svg>
            </button>
            <div className={`chat-widget ${isOpen ? '' : 'hidden'}`}>
                <div className="chat-header">
                    <span>Assistente Virtuale</span>
                    <button onClick={() => setIsOpen(false)} aria-label="Chiudi chat">&times;</button>
                </div>
                <div className="chat-body" ref={chatBodyRef}>
                    {messages.map((msg, index) => (
                        <div key={index} className={`chat-message ${msg.role}`}>
                            {msg.text}
                        </div>
                    ))}
                    {isLoading && <div className="chat-message ai loading">Sto pensando...</div>}
                </div>
                <div className="chat-input-area">
                    <input
                        type="text"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyPress={e => e.key === 'Enter' && sendMessage()}
                        placeholder="Chiedi qualcosa..."
                        aria-label="Scrivi un messaggio"
                    />
                    <button onClick={sendMessage} disabled={isLoading || !input.trim()} aria-label="Invia messaggio">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z"/>
                        </svg>
                    </button>
                </div>
            </div>
        </>
    );
};


const App = () => {
    const [selectedDay, setSelectedDay] = useState('Tutti');
    const [selectedLocation, setSelectedLocation] = useState('Tutte');

    return (
        <div className="dashboard-container">
            <Header />
            <Filters 
                selectedDay={selectedDay}
                setSelectedDay={setSelectedDay}
                selectedLocation={selectedLocation}
                setSelectedLocation={setSelectedLocation}
            />
            <ScheduleView selectedDay={selectedDay} selectedLocation={selectedLocation} />
            <PricingView />
            <Chatbot />
        </div>
    );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);

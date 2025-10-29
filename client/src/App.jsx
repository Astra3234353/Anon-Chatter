import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('');

  async function fetchMessages() {
    try {
      const response = await axios.get('http://localhost:8000/api/v1/message/');
      console.log(response.data);
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  }

  useEffect(() => {
    fetchMessages();
  }, []);

  const send = (e) => {
    e.preventDefault();

    const sendMessage = async () => {
      try {
        const response = await axios.post('http://localhost:8000/api/v1/message/', {
          text: input
        });
        setMessages(prev => [...prev, response.data]);
        setInput('');

      } catch (error) {
        console.error('Error al enviar el mensaje:', error);
      }
    };

    sendMessage();
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="px-4 py-3 bg-white shadow flex items-center justify-between">
        <h1 className="text-lg font-semibold">Chats</h1>
        <span className="text-sm text-gray-500">Conectado</span>
      </header>

      <main className="flex-1 overflow-hidden">
        <div className="h-full flex flex-col">
          <div className="p-4 overflow-auto space-y-4" style={{ scrollBehavior: 'smooth' }}>
            {messages.length === 0 ? (
              <div className="text-center text-gray-500">No hay mensajes aún</div>
            ) : (
              messages.map(m => (
                <div key={m.id} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`${m.sender === 'me' ? 'bg-blue-500 text-white' : 'bg-white text-gray-800'} max-w-xs md:max-w-md px-4 py-2 rounded-lg shadow`}>
                    <div className="text-sm">{m.text}</div>
                    <div className={`text-[11px] mt-1 ${m.sender === 'me' ? 'text-blue-100' : 'text-gray-400'} text-right`}>{m.time}</div>
                  </div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={send} className="px-4 py-3 bg-white flex items-center gap-3">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              className="flex-1 border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Escribe un mensaje..."
            />
            <button className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600">Enviar</button>
          </form>
        </div>
      </main>
    </div>
  )
}

export default App

import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiCopy, FiKey } from 'react-icons/fi';

export default function GenerateKey() {
  const [apiKey, setApiKey] = useState('');
  const [loading, setLoading] = useState(false);

  const generateKey = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/api/key/generateapikey', {
        method: 'POST',
      });
      const data = await res.json();
      if (data.key) {
        setApiKey(data.key);
        toast.success("API Key generated");
      } else {
        toast.error("Failed to generate key");
      }
    } catch (err) {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  const copyKey = async () => {
    if (!apiKey) return;
    await navigator.clipboard.writeText(apiKey);
    toast.success("Copied");
  };

  return (
    <section id="generate" className="py-32 px-8 max-w-3xl mx-auto w-full">
      <div className="border border-white rounded-3xl p-10 md:p-16 text-center bg-black flex flex-col items-center">
        <div className="w-16 h-16 bg-black border border-white rounded-2xl flex items-center justify-center mb-8 shadow-sm">
          <FiKey size={24} className="text-white" />
        </div>
        <h2 className="text-4xl font-bold mb-4 tracking-tight text-white">Generate API Key</h2>
        <p className="text-white mb-10 max-w-sm text-lg">Get your unique API key to start executing code in isolated sandboxes.</p>
        
        {!apiKey ? (
          <button 
            onClick={generateKey}
            disabled={loading}
            className="bg-white text-black border border-white px-8 py-4 rounded-xl font-medium hover:bg-black hover:text-white transition-all active:scale-95 disabled:opacity-70"
          >
            {loading ? 'Generating...' : 'Generate API Key'}
          </button>
        ) : (
          <div className="w-full max-w-md">
            <label className="text-sm font-medium text-white mb-2 block text-left">Your API Key</label>
            <div className="flex items-center gap-3">
              <input 
                type="text" 
                readOnly 
                value={apiKey} 
                className="flex-1 bg-black border border-white text-white rounded-xl px-5 py-4 font-mono text-sm focus:outline-none focus:border-white transition-colors"
              />
              <button 
                onClick={copyKey}
                className="bg-white text-black border border-white p-4 rounded-xl hover:bg-black hover:text-white transition-all active:scale-95 shrink-0"
              >
                <FiCopy size={20} />
              </button>
            </div>
            <p className="text-xs text-white mt-4 text-left">Keep this key secret. It will only be shown once.</p>
          </div>
        )}
      </div>
    </section>
  );
}

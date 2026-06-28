import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import toast from 'react-hot-toast';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function CodeBlock({ code, language }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    toast.success("Copied");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-2xl overflow-hidden border border-white my-6 bg-black">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white bg-black">
        <span className="text-xs font-mono font-medium text-white uppercase tracking-wider">{language}</span>
        <button
          onClick={handleCopy}
          className="p-1.5 text-white hover:text-black transition-colors rounded-md hover:bg-white"
        >
          {copied ? <FiCheck size={16} /> : <FiCopy size={16} />}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          padding: '1.5rem',
          backgroundColor: '#000000',
          fontSize: '0.875rem',
          lineHeight: '1.6',
          fontFamily: 'var(--mono)'
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

import CodeBlock from './CodeBlock';

export default function Docs() {
  const jsonCode = `{
  "apikey": "YOUR_API_KEY",
  "language": "python",
  "code": "print('Hello World')",
  "input": ""
}`;

const pyCode = `import requests

response = requests.post(
    "http://localhost:3000/api/mlr",
    headers={
        "Content-Type": "application/json"
    },
    json={
        "apikey": "YOUR_API_KEY",
        "language": "python",
        "code": "print('Hello World')",
        "input": ""
    }
)

print(response.json())`;

  const jsCode = `const response = await fetch("http://localhost:3000/api/mlr", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    apikey: "YOUR_API_KEY",
    language: "python",
    code: "print('Hello World')",
    input: ""
  })
});

const data = await response.json();
console.log(data);`;

  const respCode = `{
  "statusCode": 200,
  "success": true,
  "output": "Hello World\\n",
  "error": ""
}`;

  return (
    <section id="docs" className="py-32 px-8 max-w-4xl mx-auto w-full border-t border-white">
      <div className="mb-20 text-center">
        <h2 className="text-5xl font-bold mb-6 tracking-tight text-white">Documentation</h2>
        <p className="text-white text-xl max-w-2xl mx-auto">Integrate code execution seamlessly into your application using our simple REST API.</p>
      </div>

      <div className="mb-20">
        <h3 className="text-3xl font-bold mb-8 text-white">Getting Started</h3>
        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono bg-white text-black px-3.5 py-1.5 rounded-lg text-sm font-medium tracking-wide">POST</span>
          <code className="font-mono text-white bg-black px-4 py-2 rounded-lg text-[15px] border border-white">http://localhost:3000/api/mlr</code>
        </div>
        
        <h4 className="text-xl font-semibold mt-10 mb-4 text-white">Headers</h4>
        <CodeBlock language="http" code={`Content-Type: application/json`} />

        <h4 className="text-xl font-semibold mt-10 mb-4 text-white">Body</h4>
        <CodeBlock language="json" code={jsonCode} />
        
        <div className="mt-12">
          <h4 className="text-xl font-semibold mb-6 text-white">Supported Languages</h4>
          <div className="flex flex-wrap gap-4">
            {['Python', 'C++', 'Java'].map(lang => (
              <span key={lang} className="px-5 py-2.5 bg-black border border-white rounded-xl text-sm font-medium text-white">{lang}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-20">
        <h3 className="text-3xl font-bold mb-8 text-white">Python Integration</h3>
        <CodeBlock language="python" code={pyCode} />
      </div>

      <div className="mb-20">
        <h3 className="text-3xl font-bold mb-8 text-white">JavaScript Integration (Node.js/Fetch)</h3>
        <CodeBlock language="javascript" code={jsCode} />
      </div>

      <div className="mb-20">
        <h3 className="text-3xl font-bold mb-8 text-white">Sample Response</h3>
        <CodeBlock language="json" code={respCode} />
      </div>
    </section>
  );
}

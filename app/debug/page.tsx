// app/debug/page.tsx (surface versions + grep for code fences)
import fs from 'node:fs';
import child_process from 'node:child_process';


export default async function DebugPage() {
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
let fences = '';
try {
fences = child_process.execSync(`grep -R --line-number "\`\`\`" . | grep -v node_modules || true`, { encoding: 'utf8' });
} catch {}
return (
<div className="mx-auto max-w-3xl space-y-4 p-4">
<h1 className="text-2xl font-bold">Debug</h1>
<div className="rounded-xl border border-neutral-800 p-4">
<h2 className="font-semibold">Dependencies</h2>
<pre className="mt-2 overflow-x-auto text-sm">{JSON.stringify(pkg.dependencies, null, 2)}</pre>
</div>
<div className="rounded-xl border border-neutral-800 p-4">
<h2 className="font-semibold">Code fences found</h2>
<pre className="mt-2 overflow-x-auto text-sm">{fences || 'none'}</pre>
</div>
</div>
);
}

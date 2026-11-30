// Demonstrates a dependency fetched directly by the application at runtime.
// Uses Node's built-in fetch and imports the pinned ESM entry point from esm.sh.
// underscore@1.12.0 is intentionally vulnerable (CVE-2021-23358, fixed in 1.12.1).
const response = await fetch('https://esm.sh/underscore@1.12.0?bundle');
if (!response.ok) throw new Error(`Runtime dependency download failed: ${response.status}`);

const source = await response.text();
const moduleUrl = `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
const { default: _ } = await import(moduleUrl);
console.log(`Runtime-fetched underscore@${_.VERSION}: ${_.template('hello <%= name %>')({ name: 'fixture' })}`);

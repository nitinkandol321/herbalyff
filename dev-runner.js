import { spawn } from 'child_process';
import { createWriteStream } from 'fs';

const args = process.argv.slice(2);
const cleanArgs = [];
let hostValue = null;
let portValue = null;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--host') {
    if (i + 1 < args.length && !args[i + 1].startsWith('-')) {
      hostValue = args[i + 1];
      i++;
    } else {
      hostValue = '0.0.0.0';
    }
  } else if (args[i].startsWith('--host=')) {
    hostValue = args[i].split('=')[1];
  } else if (args[i] === '--port') {
    if (i + 1 < args.length && !args[i + 1].startsWith('-')) {
      portValue = args[i + 1];
      i++;
    }
  } else if (args[i].startsWith('--port=')) {
    portValue = args[i].split('=')[1];
  } else {
    cleanArgs.push(args[i]);
  }
}

// Construct arguments for Next.js dev server
const nextArgs = ['dev'];

// In Next.js, hostname is specified using -H or --hostname
if (hostValue) {
  nextArgs.push('-H', hostValue);
} else {
  nextArgs.push('-H', '0.0.0.0');
}

// Port is specified using -p or --port
if (portValue) {
  nextArgs.push('-p', portValue);
} else {
  if (!cleanArgs.includes('-p') && !cleanArgs.includes('--port')) {
    nextArgs.push('-p', '3000');
  }
}

nextArgs.push(...cleanArgs);

console.log(`[DevRunner] Running: npx next ${nextArgs.join(' ')}`);

// Write logs to a file in the workspace
const logStream = createWriteStream('./dev-server.log', { flags: 'a' });
logStream.write(`\n--- Starting Next.js Dev Server at ${new Date().toISOString()} ---\n`);
logStream.write(`Arguments: ${JSON.stringify(nextArgs)}\n`);

const child = spawn('npx', ['next', ...nextArgs], { shell: true });

child.stdout.on('data', (data) => {
  process.stdout.write(data);
  logStream.write(data);
});

child.stderr.on('data', (data) => {
  process.stderr.write(data);
  logStream.write(data);
});

child.on('error', (err) => {
  console.error('[DevRunner] Error running Next.js:', err);
  logStream.write(`Spawn Error: ${err.message}\n`);
  process.exit(1);
});

child.on('exit', (code) => {
  logStream.write(`Subprocess exited with code ${code}\n`);
  process.exit(code ?? 0);
});


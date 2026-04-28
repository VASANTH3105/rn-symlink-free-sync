const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
const moduleName = args[0] || 'sample-module';
const modulePath = path.join(__dirname, '../node_modules', moduleName);
const packageJsonPath = path.join(modulePath, 'package.json');

const yellow = msg => { console.log('\x1b[33m%s\x1b[0m', msg); };
const green = msg => { console.log('\x1b[32m%s\x1b[0m', msg); };

try {
  // If user hasn't run npm install, let's just mock the installation for this structural demo
  if (!fs.existsSync(modulePath)) {
    yellow(`⚠️  Simulating npm install... creating ${modulePath}`);
    fs.mkdirSync(modulePath, { recursive: true });
    fs.cpSync(path.join(__dirname, '../../', moduleName), modulePath, { recursive: true });
  }

  const raw = fs.readFileSync(packageJsonPath, 'utf8');
  const packageJson = JSON.parse(raw);

  if (packageJson.dev) {
    throw new Error(`Module is already linked for development!`);
  }

  const indexPath = './src/index.ts';

  // Rewrite entry points to point to uncompiled source
  packageJson.source = indexPath;
  packageJson.module = indexPath;
  packageJson.types = indexPath;
  packageJson.main = indexPath;
  if(!packageJson.exports) packageJson.exports = { ".": { "import": {} } };
  packageJson.exports['.'].import.types = indexPath;
  packageJson.exports['.'].import.default = indexPath;
  packageJson.dev = true;

  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));

  green(`✅ Module: ${moduleName} linked successfully!`);
  yellow(`⚠️  Now run: "npm run dev" in "${moduleName}" folder to start file watching!`);
} catch (err) {
  yellow(err.message);
}

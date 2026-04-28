const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');
const { execSync } = require('child_process');

const args = process.argv.slice(2);
const repoPathFromArgs = args[0];

// Defaulting parent app to SampleApp assuming they are sibling folders
const parentAppPath = repoPathFromArgs || path.join(__dirname, '../../SampleApp');
const pkgPath = path.join(__dirname, '../package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

const libraryPath = path.join(parentAppPath, 'node_modules', pkg.name);
const srcPath = path.join(libraryPath, 'src/');
const pkgPathInParentRepo = path.join(libraryPath, 'package.json');
const DEBOUNCE_MS = 500;

let timer;

const yellow = (msg) => { console.log('\x1b[33m%s\x1b[0m', msg); };
const green = (msg) => { console.log('\x1b[32m%s\x1b[0m', msg); };

const sync = () => {
  yellow('Syncing...');
  
  // Create srcPath if it doesn't exist
  if (!fs.existsSync(srcPath)) {
    fs.mkdirSync(srcPath, { recursive: true });
  }

  try {
    const pkgInParentRepo = JSON.parse(fs.readFileSync(pkgPathInParentRepo, 'utf8'));
    if (!pkgInParentRepo.dev) {
      throw Error(`⚠️  Module not linked in parent repo. Please run 'npm run link-module ${pkg.name}' in parent repo.`);
    }
  } catch (e) {
    yellow(`Skipping dev flag check: ${e.message}`);
  }

  // Rsync the src folder
  execSync(`rsync src/ ${srcPath} -av --delete`, { stdio: 'inherit', shell: true });
  green('✅ Done. Waiting for next change..');
};

try {
  if (!fs.existsSync(parentAppPath)) {
    throw Error(`⚠️  Parent repo path doesn't exist: ${parentAppPath}`);
  }

  // Initial sync
  sync();

  const watcher = chokidar.watch('src', {
    ignoreInitial: true,
    awaitWriteFinish: { stabilityThreshold: 200, pollInterval: 100 },
  });

  watcher.on('all', (event, path) => {
    if (event === 'change') {
      sync();
    } else {
      clearTimeout(timer);
      timer = setTimeout(sync, DEBOUNCE_MS);
    }
  });

  yellow(`⚠️  Reset metro bundler cache in parent repo if needed.`);
} catch (err) {
  yellow(err.message);
}

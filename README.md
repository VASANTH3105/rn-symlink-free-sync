# React Native Monorepo Architecture: Hot-Reload Module Linkage

This repository demonstrates a highly efficient, custom hot-reloading architecture designed to seamlessly link a local React Native library (`sample-module`) into a React Native application (`SampleApp`) for local development.

Normally, using `npm link` or `yarn link` inside a React Native project breaks the Metro Bundler due to how it handles symlinks. This setup entirely bypasses symlink issues using an **rsync + package mutation** approach, enabling instant hot-reloading across the boundaries of the parent app and the local module.

## 📂 Repository Structure

The project consists of two distinct components:

1. **`SampleApp/`**: A standard React Native application. It acts as the "parent" host.
2. **`sample-module/`**: A local React Native library. It contains reusable components, screens, or logic.

## 🚀 How It Works

This setup relies on two customized scripts working in tandem:

### 1. Module Linking (`scripts/module-link.js` inside SampleApp)
When you link the module, the script navigates into the app's `node_modules/sample-module` folder. Instead of relying on compiled code (e.g., `lib/index.js`), it dynamically rewrites the module's `package.json` entry points (`main`, `module`, `source`) to point directly to the uncompiled source code (`src/index.ts`). It also sets a `dev: true` flag to indicate the module is in development mode.

### 2. File Synchronization (`scripts/module.dev.js` inside sample-module)
When you start development in the module, this script launches `chokidar` to watch your local `src/` directory for any changes. The moment you save a file, it uses `rsync` to instantly copy the modified files directly into `SampleApp/node_modules/sample-module/src/`.

Because the app's `metro.config.js` is instructed to watch this directory, Metro instantly detects the file change and triggers a Hot Reload in your emulator or device!

---

## 💻 Getting Started

Follow these steps to experience the local linkage and hot reloading in action:

### Step 1: Install Dependencies
First, navigate into the app and install the necessary dependencies (this will also copy the local module into `node_modules`):
```bash
cd SampleApp
npm install
```

### Step 2: Link the Module
Still inside `SampleApp`, run the link script. This mutates the package configuration to allow uncompiled source imports:
```bash
npm run link-module sample-module
```

### Step 3: Start the Metro Bundler
Start the React Native development server for the parent app:
```bash
npm start
```
*(You can now launch the app on your iOS simulator or Android emulator)*

### Step 4: Start File Watching
Open a **second terminal window**, navigate to your library, and start the development file watcher:
```bash
cd sample-module
npm run dev
```

### 🎉 Test the Hot Reload!
With everything running, open `sample-module/src/index.ts` in your editor. Change the text inside the `<Text>` component and hit save. 

You will instantly see the terminal sync the file, and the app will hot-reload with your new changes!

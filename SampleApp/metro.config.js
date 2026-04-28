const fs = require('fs');
const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);
const { assetExts, sourceExts } = defaultConfig.resolver;

// We point directly to the module in node_modules, specifically its src folder
const sampleModulePath = path.resolve(__dirname, 'node_modules/sample-module/src');

const extraNodeModulesPaths = {};

if (fs.existsSync(sampleModulePath)) {
  extraNodeModulesPaths['sample-module'] = sampleModulePath;
}

const extraNodeModules = new Proxy(extraNodeModulesPaths, {
  get: (target, name) => target[name] || path.join(__dirname, 'node_modules', name),
});

const config = {
  // Watch the module's src directory for hot reloading
  watchFolders: fs.existsSync(sampleModulePath) ? [sampleModulePath] : [],
  resolver: {
    sourceExts: [...sourceExts, 'cjs', 'svg', 'js', 'jsx', 'ts', 'tsx', 'json', 'png'],
    extraNodeModules,
  },
};

module.exports = mergeConfig(defaultConfig, config);

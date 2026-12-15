const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// portfolio demo: swap the sqlite key-value store for a localStorage shim on web only
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === "web" && moduleName === "expo-sqlite/kv-store") {
    return {
      type: "sourceFile",
      filePath: path.resolve(__dirname, "web-demo/kv-store.web.js"),
    };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;

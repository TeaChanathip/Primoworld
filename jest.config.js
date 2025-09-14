/** @type {import("jest").Config} **/
export default {
  testEnvironment: "node",
  transform: {
    "^.+\\.(ts|tsx)$": ["babel-jest", { configFile: "./babel.config.json" }]
  },
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"]
};
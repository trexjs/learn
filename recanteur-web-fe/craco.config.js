/* craco.config.js */
const path = require(`path`);

module.exports = {
  webpack: {
    alias: {
      "@": path.resolve(__dirname, "src/"),
      // "@ikuretechsoft/recanteur-pkg/shared/infra": path.resolve(
      //   __dirname,
      //   "src/"
      // ),
    },
  },
};

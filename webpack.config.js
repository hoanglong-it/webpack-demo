const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  mode: "development", // Chế độ phát triển
  entry: "./src/index.js", // Điểm khởi đầu
  output: {
    filename: "bundle.js", // Tệp đầu ra duy nhất
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  devServer: {
    open: true, // Tự động mở trình duyệt
    port: 3000,
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader", // Dùng Babel để biên dịch JSX và ES6
          options: {
            presets: ["@babel/preset-env", "@babel/preset-react"],
          },
        },
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html", // Dùng template HTML
    }),
  ],
  resolve: {
    extensions: [".js", ".jsx"],
  },
};

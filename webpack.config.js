const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { VueLoaderPlugin } = require("vue-loader");

const isWidgetBuild = process.env.WIDGET === 'true';

module.exports = {
  entry: isWidgetBuild ? "./src/widget.ts" : "./src/main.ts",

  output: {
    path: path.resolve(__dirname, "dist"),
    filename: isWidgetBuild ? "widget.js" : "[name].js",
    library: isWidgetBuild ? { type: 'umd' } : undefined,
    globalObject: "self",
    clean: true
  },

  devServer: {
    static: "./dist",
    hot: true,
    port: 3000,
    open: true
  },

  resolve: {
    extensions: [".ts", ".js", ".vue"],
    alias: {
      vue: "vue/dist/vue.runtime.esm-browser.js"
    }
  },

  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: "vue-loader",
        options: {
          customElement: isWidgetBuild
        }
      },
      {
        test: /\.ts$/,
        use: {
          loader: "ts-loader",
          options: {
            transpileOnly: true,
            appendTsSuffixTo: [/\.vue$/],
          }
        }
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: ["babel-loader"]
      },
      {
        test: /\.scss$/,
        use: [
          "vue-style-loader",
          "css-loader",
          "sass-loader"
        ]
      }
    ]
  },

  plugins: isWidgetBuild ? [
    new VueLoaderPlugin()
  ] : [
    new VueLoaderPlugin(),
    new HtmlWebpackPlugin({
      template: "./public/index.html",
      filename: "index.html"
    })
  ]
};
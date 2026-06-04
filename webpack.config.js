const path = require('path');
const htmlWebpackLpugin = require('html-webpack-plugin')
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const terserPlugin = require('terser-webpack-plugin');

module.exports = {
  mode: 'production',
  entry: './src/index.tsx',
  output: {
      path: path.resolve(__dirname, 'dist'),
      filename: 'bundle.[contenthash].js',
      clean: true,
  },
  //helps in debugging, we can get single compnent file to debug instaed of bundle file like bundle.js
  devtool: 'source-map',
  //to run the application, this server will craete build in "in-memory"
  devServer: {
    static: {
        directory: path.resolve(__dirname, 'dist'),
    },
    port: 3000,
    open: true,
  },
  //it's used to resolve imports, in app.js we have a import import HomeComp from "./components/HomeComp";
  //where it dosen't contain any extension,this piece of code try to resolve it first using .tsx then .ts then .jsx and .js
  resolve: {
    extensions: ['.tsx', '.ts', '.jsx', '.js'],
  },
  //These options allows you to control how webpack notifies you of asset and entry points that exceed a specific file limit
  performance: {
    hints: 'warning',
    maxAssetSize: 1000000,
    maxEntrypointSize: 1000000,
  },
  module: {
      rules: [
          //for loading react to javascspit
          {
              test: /\.(?:ts|tsx)$/,
              exclude: /node_modules/,
              use: {
                  loader: 'babel-loader',
                  options: {
                      presets: ['@babel/preset-env', '@babel/preset-react', "@babel/preset-typescript"]
                  }
              }
          },
          //for loading css in same file ie bundle.js --> use: ['style-loader', "css-loader"],
          //for loading css as seperate file --> use: [MiniCssExtractPlugin.loader, "css-loader"],
          {
              test: /\.css$/,
              exclude: /\.module\.css$/,
              use: [MiniCssExtractPlugin.loader, "css-loader"],
          },
          // Target only CSS module files
          {
            test: /\.module\.css$/, // Target only CSS module files
            use: [
              MiniCssExtractPlugin.loader,
              {
                loader: "css-loader",
                options: {
                  modules: {
                    namedExport: false,
                  }
                },
              },
            ],
          },
          //for loading assets like img, media, etc 
          {
            test: /\.(png|svg|jpg|jpeg|gif)$/i,
            type: 'asset/resource',
          },
      ]
  },
  //TerserPlugin for more enhanced production builds
  optimization: {
    minimize: true,
    minimizer: [new terserPlugin()]
  },
  plugins: [
    //to dynamically generate html file into dist folder by copying from public file
    new htmlWebpackLpugin({
      filename: 'indexabc.html',
      template: './public/index.html'
    }),
    //to create css file sepeeratly
    new MiniCssExtractPlugin()
  ]
}
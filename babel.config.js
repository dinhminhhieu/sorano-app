module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    // zod v4 dùng `export * as ns` → cần transform trước khi đóng gói (Metro/Hermes).
    '@babel/plugin-transform-export-namespace-from',
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: { '@': './src' },
        extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
      },
    ],
  ],
};

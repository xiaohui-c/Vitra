module.exports = {
  plugins: [
    require('postcss-nested'),
    require('postcss-import'),
    require('postcss-each')({
      plugins: {
        beforeEach: [
        require('postcss-for'),
        require('postcss-color-mix'),
      ]}
    }),
    require('autoprefixer'),
  ]
}

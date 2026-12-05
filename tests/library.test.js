const test = require('node:test')
const assert = require('node:assert/strict')
const catalog = require('../catalog.json')
const recipeIndex = require('../recipes/index.json')
const details = require('../construct/details.json')
const { createLibrary } = require('../src/library.js')

const library = createLibrary({
  ...catalog,
  references: catalog.references.map(entry => ({ ...entry, ...details[entry.id] })),
  recipes: recipeIndex.map(recipe => ({ ...recipe, code: '' }))
})
const total = query => library.search({ query, limit: 0 }).total

test('un plural encuentra lo mismo que su singular', () => {
  for (const [plural, singular] of [['botones', 'boton'], ['confirmaciones', 'confirmación'], ['menus', 'menu'], ['listas', 'lista'], ['gráficos', 'grafico']]) {
    assert.ok(total(singular) > 0, singular + ' debería tener resultados')
    assert.equal(total(plural), total(singular), plural)
  }
})

test('un término sin coincidencias sigue sin resultados', () => {
  assert.equal(total('zzzzzes'), 0)
})

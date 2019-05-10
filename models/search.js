/*
 * search.js
 */


const hpo = require('../helpers/hpo.js')
const vicc = require('../helpers/vicc.js')

module.exports = {
  autocomplete,
  byTerm,
}

function autocomplete(input, fetchAll = false) {
  return hpo.search(input, fetchAll)
}

function byTerm(term) {
  return vicc.search(term)
}

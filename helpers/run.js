/*
 * test.js
 */

const hpo = require('./hpo')
const vicc = require('./vicc')

test()

async function test() {
  // const response = await hpo.search('eye')
  // const response = await hpo.genes('HP:0012174')
  const response = await vicc.search('sarcoma')
  console.log(response)
}

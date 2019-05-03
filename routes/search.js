/*
 * search.js
 */


module.exports = function (fastify, opts, next) {

  fastify.get('/:term', function (request, reply) {
    console.log(request)

    Promise.resolve(['one', 'two', 'three'])
    .then(reply.okHandler())
  })

  next()
}

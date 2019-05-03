/*
 * api.js
 */

import axios from 'axios'

const PREFIX = '/api'

export function search(term) {
  return get(`/search/${term}`)
}



function get(route, options) {
  return axios.get(PREFIX + route, options).then(handleAPIResponse )
}

function post(route, options) {
  return axios.post(PREFIX + route, options).then(handleAPIResponse)
}

function handleAPIResponse(response) {
  const apiResponse = response.data
  if (apiResponse.ok === false) {
    const e = new Error(apiResponse.message)
    e.message = apiResponse.message
    e.stack = apiResponse.stack
    return Promise.reject(e)
  }
  return apiResponse.data
}

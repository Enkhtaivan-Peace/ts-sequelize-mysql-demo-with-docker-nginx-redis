'use strict'
const autocannon = require('autocannon')
require("dotenv").config()

function startBench() {

  const url = `http://localhost:${process.env.PORT}` || 8001

  const args = process.argv.slice(2)
  const numberConnection = args[0] || 1000
  const maxConnectionRequests = args[1] || 1000;
  
  const instance = autocannon({
    url,
    connections: numberConnection,
    duration: 10,
    maxConnectionRequests,
    headers: {
      "content-type" : "application/json",
    },
    requests: [
      {
        method: "POST",
        path: "/api/v1/login",
        setupRequest: function() {
            
            return request
        }
      }
    ]
  }, finishedBench)

  autocannon.track(instance)

  function finishedBench(err, res) {
    console.log("finished benchmark", err, res)
  }
}

startBench()
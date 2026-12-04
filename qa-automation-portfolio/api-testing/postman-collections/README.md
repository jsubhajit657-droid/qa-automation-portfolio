# Postman Collections

Import `jsonplaceholder-smoke.postman_collection.json` into Postman.

Before running, add a collection variable:

| Variable | Initial value |
|---|---|
| baseUrl | https://jsonplaceholder.typicode.com |

The collection includes a GET request and a simulated POST request. Tests validate status codes, response fields, and response time.

JSONPlaceholder simulates write operations; created records are not persisted like a production database. Publish only sanitized, actual execution results.

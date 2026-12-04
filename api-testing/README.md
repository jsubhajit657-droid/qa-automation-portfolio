# API Testing

This section demonstrates API testing with Postman using the public JSONPlaceholder practice API.

## Included

- [Postman smoke collection](./postman-collections/jsonplaceholder-smoke.postman_collection.json)
- [Collection instructions](./postman-collections/README.md)

## Coverage

- GET and POST requests
- HTTP status validation
- JSON response structure and required fields
- Response-time assertion
- Synthetic request payloads

## Run

1. Import the collection JSON into Postman.
2. Create a collection variable named `baseUrl` with value `https://jsonplaceholder.typicode.com`.
3. Run the collection using Collection Runner.
4. Review each assertion and save the actual execution report if needed.

JSONPlaceholder simulates write operations; POST responses do not represent persistent database changes.

Never commit real tokens, passwords, cookies, customer data, or private environment URLs.

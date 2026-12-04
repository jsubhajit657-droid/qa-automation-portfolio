# API Testing

Postman examples target JSONPlaceholder, a public practice API. Its write endpoints simulate responses and do not persist changes.

## Folders
- postman-collections: importable collection.
- environments: safe sample environment export; no credentials.
- test-data: synthetic request payloads.
- reports: report guidance; generated run output is not committed.

Import the collection and environment into Postman, select the environment, and run the collection. Review status, response schema, required fields, and response-time assertions. Never commit real tokens or private endpoints.

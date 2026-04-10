## Plan: Simple Node.js Chroma Test App

A basic Node.js application to connect to a local Chroma Docker instance, populate a collection with sample data, and perform basic CRUD and similarity search operations to verify the database is functioning correctly.

**Steps**
1. Initialize a new Node.js project directory and install the `chromadb` package
2. Create the main wrapper script (e.g., `app.js`) to handle the asynchronous test flow
3. Implement the connection test to verify the `ChromaClient` can ping the server via the `heartbeat` method
4. Implement collection management by using `getOrCreateCollection` to ensure a clean slate
5. Add sample documents with distinct semantical meanings and arbitrary metadata to the collection
6. Execute a semantic text query to test the vector search and verify the results align with the requested meaning
7. Execute a metadata-filtered query to test exact-match filtering
8. Implement cleanup by deleting the collection and validating the final state

**Relevant files**
- `package.json` — to manage the `chromadb` dependency
- `app.js` — the main script containing the Chroma tests

**Verification**
1. Ensure the Chroma Docker container is actively running on port 8000
2. Execute the script using `node app.js`
3. Verify the console output displays a successful heartbeat, the correct semantically matching documents for the queries, and a successful cleanup confirmation

**Decisions**
- The app will use the default built-in embedding function provided by the `chromadb` package, so no external API keys (like OpenAI) are required to run the tests.
- The script will execute sequentially to clearly demonstrate the lifecycle of data in Chroma.
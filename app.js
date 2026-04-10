const { ChromaClient } = require('chromadb');

async function main() {
    // 1. Create client and test connection
    const client = new ChromaClient({ path: "http://localhost:8000" });
    
    console.log("=== Testing Connection ===");
    try {
        const heartbeat = await client.heartbeat();
        console.log(`✅ Heartbeat successful: ${heartbeat}`);
    } catch (error) {
        console.error("❌ Failed to connect to ChromaDB. Ensure the Docker container is running on port 8000.");
        console.error(error);
        process.exit(1);
    }

    // 2. Collection management
    console.log("\n=== Setting up Collection ===");
    const collectionName = "test-collection";
    const collection = await client.getOrCreateCollection({ name: collectionName });
    console.log(`✅ Collection "${collectionName}" ready.`);

    // 3. Add sample documents
    console.log("\n=== Adding Sample Documents ===");
    const docs = [
        "The quick brown fox jumps over the lazy dog.",
        "Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine.",
        "Deep learning is a subset of machine learning, which is essentially a neural network with three or more layers."
    ];
    const metadatas = [
        { source: "fable", type: "animal" },
        { source: "documentation", type: "programming" },
        { source: "textbook", type: "ai" }
    ];
    const ids = ["id1", "id2", "id3"];

    await collection.add({
        ids: ids,
        documents: docs,
        metadatas: metadatas
    });
    console.log(`✅ Added ${docs.length} documents.`);

    // 4. Semantic text query
    console.log("\n=== Testing Semantic Query ===");
    const semanticResults = await collection.query({
        queryTexts: ["machine learning and artificial intelligence concepts"],
        nResults: 1
    });
    console.log(`Querying for: "machine learning and artificial intelligence concepts"`);
    console.log(`Top result document: "${semanticResults.documents[0] && semanticResults.documents[0][0]}"`);
    console.log(`✅ Semantic query complete.`);

    // 5. Metadata-filtered query
    console.log("\n=== Testing Metadata-Filtered Query ===");
    const filterResults = await collection.get({
        where: { type: "programming" }
    });
    console.log(`Filtering for { type: "programming" }`);
    console.log(`Matched document: "${filterResults.documents[0]}"`);
    console.log(`✅ Metadata-filtered query complete.`);

    // 6. Cleanup
    console.log("\n=== Cleaning up ===");
    await client.deleteCollection({ name: collectionName });
    console.log(`✅ Collection "${collectionName}" deleted.`);
    
    console.log("\nAll tests passed successfully! 🎉");
}

main().catch(console.error);
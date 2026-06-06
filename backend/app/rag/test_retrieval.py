from app.rag.retriever import retrieve_context

query = "machine learning algorithms"

docs = retrieve_context(query)

for i, doc in enumerate(docs):
    print(f"\n--- Result {i+1} ---\n")
    print(doc[:500])
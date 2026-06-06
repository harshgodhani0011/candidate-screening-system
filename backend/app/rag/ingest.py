from app.rag.loader import load_documents
from app.rag.vectorstore import create_vector_store

PDF_PATH = "knowledge_base/ml_book.pdf"

documents = load_documents(PDF_PATH)

vector_db = create_vector_store(documents)

print("Knowledge Base Indexed Successfully")
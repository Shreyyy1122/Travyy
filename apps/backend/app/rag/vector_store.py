import chromadb
from sentence_transformers import SentenceTransformer

client = chromadb.PersistentClient(path="app/chroma_db")

collection = client.get_or_create_collection(
    name="travyy_places"
)

embedding_model = SentenceTransformer("all-MiniLM-L6-v2")


def clean_metadata(metadata):
    cleaned = {}

    for key, value in metadata.items():

        if value is None:
            cleaned[key] = ""

        elif isinstance(value, (str, int, float, bool)):
            cleaned[key] = value

        else:
            cleaned[key] = str(value)

    return cleaned


def add_documents(documents):

    ids = []
    texts = []
    metadatas = []

    for doc in documents:
        ids.append(doc["id"])
        texts.append(doc["text"])
        metadatas.append(clean_metadata(doc["metadata"]))

    embeddings = embedding_model.encode(texts).tolist()

    existing = collection.get()["ids"]

    new_ids = []
    new_texts = []
    new_embeddings = []
    new_metadatas = []

    for i in range(len(ids)):
        if ids[i] not in existing:
            new_ids.append(ids[i])
            new_texts.append(texts[i])
            new_embeddings.append(embeddings[i])
            new_metadatas.append(metadatas[i])

    if new_ids:
        collection.add(
            ids=new_ids,
            documents=new_texts,
            embeddings=new_embeddings,
            metadatas=new_metadatas,
        )


def search(query, k=5):

    embedding = embedding_model.encode(query).tolist()

    results = collection.query(
        query_embeddings=[embedding],
        n_results=k,
    )

    places = []

    if results["metadatas"]:

        for metadata in results["metadatas"][0]:
            places.append(metadata)

    return places
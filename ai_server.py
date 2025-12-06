# ai_server_chat.py
from fastapi import FastAPI, Request
from transformers import AutoModelForCausalLM, AutoTokenizer, GenerationConfig
from sentence_transformers import SentenceTransformer, util
import torch

# --- Load MPT model locally ---
model_name = "mosaicml/mpt-7b-chat"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(
    model_name,
    device_map="auto",
    torch_dtype=torch.float16
)
print("Model device:", next(model.parameters()).device)

# --- Optional embedding model for reference context ---
embedder = SentenceTransformer("all-MiniLM-L6-v2")
solved_posts = [
    {"id": 1, "text": "Here's how you solve the chain rule step by step: ..."}
]
embeddings = embedder.encode([p["text"] for p in solved_posts], convert_to_tensor=True)

# --- In-memory conversation history ---
conversation_history = {}  # key = user_id, value = list of messages

# --- FastAPI app ---
app = FastAPI()

def generate_answer(user_id: str, question: str, context: str = "") -> str:
    """
    Generate a human-like response from the assistant.
    """
    # Start with a system instruction for the assistant
    system_prompt = "You are a friendly, helpful assistant. Respond naturally to the user."

    # Keep only last 6 messages to prevent hallucination
    history_messages = conversation_history.get(user_id, [])[-6:]
    history_text = "\n".join([f"{m['role']}: {m['text']}" for m in history_messages])

    # Build the final prompt
    prompt = f"{system_prompt}\n{history_text}\nUser: {question}\nAssistant:"
    if context:
        prompt += f"\n[Reference context only]: {context}"

    # Tokenize input
    inputs = tokenizer(prompt, return_tensors="pt").to("cuda")

    # Configure generation for more natural replies
    generation_config = GenerationConfig(
        max_new_tokens=5000,
        do_sample=True,        # sampling enabled for variation
        temperature=0.7,       # moderate randomness
        top_p=0.9,
        pad_token_id=tokenizer.eos_token_id,
        eos_token_id=tokenizer.eos_token_id
    )

    # Generate output
    outputs = model.generate(**inputs, generation_config=generation_config)

    # Decode and remove the prompt portion
    raw_output = tokenizer.decode(outputs[0], skip_special_tokens=True)
    answer = raw_output.split("Assistant:")[-1].strip()

    return answer

@app.post("/ai-help")
async def ai_help(request: Request):
    data = await request.json()
    user_id = data.get("user_id", "dummy_user")
    question = data.get("question", "")

    if user_id not in conversation_history:
        conversation_history[user_id] = []

    # Optional: retrieve top similar solved posts if relevant
    context = ""
    if solved_posts:
        query_embedding = embedder.encode(question, convert_to_tensor=True)
        scores = util.cos_sim(query_embedding, embeddings)[0]
        best_score, best_idx = torch.max(scores, dim=0)
        if best_score.item() > 0.5:  # use only highly relevant references
            context = solved_posts[best_idx]["text"]

    # Generate assistant response
    answer = generate_answer(user_id, question, context)

    # Save conversation history
    conversation_history[user_id].append({"role": "User", "text": question})
    conversation_history[user_id].append({"role": "Assistant", "text": answer})

    return {"answer": answer}

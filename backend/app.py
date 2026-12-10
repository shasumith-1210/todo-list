import asyncio
from flask import Flask, jsonify, request
from prisma import Prisma

app = Flask(__name__)

async def run_db(operation):
    db = Prisma()
    await db.connect()
    try:
        return await operation(db)
    finally:
        await db.disconnect()

@app.get('/api/health')
def health():
    return jsonify({'status': 'ok'})

@app.get('/api/todos')
def list_todos():
    async def op(db): return await db.todo.find_many(order={'id': 'desc'})
    return jsonify([x.model_dump() for x in asyncio.run(run_db(op))])

@app.post('/api/todos')
def add_todo():
    title = ((request.get_json(silent=True) or {}).get('title') or '').strip()
    if not title: return jsonify({'error': 'Task title is required'}), 400
    async def op(db): return await db.todo.create(data={'title': title})
    return jsonify(asyncio.run(run_db(op)).model_dump()), 201

@app.patch('/api/todos/<int:todo_id>')
def update_todo(todo_id):
    data = request.get_json(silent=True) or {}
    update = {}
    if 'completed' in data: update['completed'] = bool(data['completed'])
    if 'title' in data:
        title = (data['title'] or '').strip()
        if not title: return jsonify({'error': 'Title cannot be empty'}), 400
        update['title'] = title
    if not update: return jsonify({'error': 'No update supplied'}), 400
    async def op(db):
        old = await db.todo.find_unique(where={'id': todo_id})
        return await db.todo.update(where={'id': todo_id}, data=update) if old else None
    todo = asyncio.run(run_db(op))
    if todo is None: return jsonify({'error': 'Task not found'}), 404
    return jsonify(todo.model_dump())

@app.delete('/api/todos/<int:todo_id>')
def remove_todo(todo_id):
    async def op(db):
        old = await db.todo.find_unique(where={'id': todo_id})
        if old: await db.todo.delete(where={'id': todo_id})
        return old is not None
    if not asyncio.run(run_db(op)): return jsonify({'error': 'Task not found'}), 404
    return jsonify({'message': 'Task deleted'})

if __name__ == '__main__': app.run(host='0.0.0.0', port=5000)

function TodoItem({
  task,
  onDelete,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  editingId,
  editingTitle,
  setEditingTitle,
}) {
  const isEditing = editingId === task.id

  return (
    <li className="todo-item">
      {isEditing ? (
        <>
          <input
            type="text"
            className="input"
            value={editingTitle}
            onChange={(e) => setEditingTitle(e.target.value)}
          />
          <button className="add-button" onClick={() => onSaveEdit(task.id)}>
            Зберегти
          </button>
        </>
      ) : (
        <>
          <span className="task-text">{task.title}</span>
          <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
            <button className="add-button" onClick={() => onStartEdit(task)}>
              Редагувати
            </button>
            <button className="delete-button" onClick={() => onDelete(task.id)}>
              Видалити
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem
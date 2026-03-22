import TodoItem from './TodoItem'

function TodoList({
  tasks,
  onDelete,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  editingId,
  editingTitle,
  setEditingTitle,
}) {
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onStartEdit={onStartEdit}
          onSaveEdit={onSaveEdit}
          onCancelEdit={onCancelEdit}
          editingId={editingId}
          editingTitle={editingTitle}
          setEditingTitle={setEditingTitle}
        />
      ))}
    </ul>
  )
}

export default TodoList
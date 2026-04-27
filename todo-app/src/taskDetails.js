import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

function TaskDetails() {
  const { task_id } = useParams();

  const task = useSelector(state =>
    state.repository.find(t => t.id === Number(task_id))
  );

  if (!task) return <p>Task not found</p>;

  return (
    <div>
      <h2>Task Details</h2>

      <p>ID: {task.id}</p>
      <p>Content: {task.content}</p>
      <p>Date: {task.date}</p>
      <p>State: {task.state}</p>
    </div>
  );
}

export default TaskDetails;
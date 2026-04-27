import { useSelector, useDispatch } from 'react-redux';
import { addTask, updateState } from './taskSlice';
import { useState } from 'react';
import { Link } from 'react-router-dom';

function TaskList() {
  const tasks = useSelector(state => state.repository);
  const dispatch = useDispatch();

  const [content, setContent] = useState('');
  const [date, setDate] = useState('');

  const handleAdd = () => {
    if (!content) return;

    dispatch(addTask({
      id: Date.now(),
      content,
      date,
      state: "created"
    }));

    setContent('');
    setDate('');
  };

  return (
    <div>
      <h2>Tasks</h2>

      {/* Create */}
      <input
        placeholder="task content"
        value={content}
        onChange={e => setContent(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
      />

      <button onClick={handleAdd}>Add</button>

      <hr />

      {/* List */}
      {tasks.map(task => (
        <div key={task.id}>
          <p>
            #{task.id} - {task.content} ({task.date})
          </p>

          {/* State dropdown */}
          <select
            value={task.state}
            onChange={(e) =>
              dispatch(updateState({
                id: task.id,
                newState: e.target.value
              }))
            }
          >
            <option value="created">created</option>
            <option value="inprogress">inprogress</option>
            <option value="done">done</option>
          </select>

          {/* Details link */}
          <Link to={`/task/${task.id}`}>
            <button>Details</button>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
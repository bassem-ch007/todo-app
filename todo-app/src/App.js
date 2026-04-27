import TaskList from './taskList';
import TaskDetails from './taskDetails';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TaskList />} />
        <Route path="/task/:task_id" element={<TaskDetails />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;

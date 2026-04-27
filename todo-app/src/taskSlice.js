import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  { id: 1, content: "Task 1", date: "2026-04-27", state: "created" },
  { id: 2, content: "Task 2", date: "2026-04-27", state: "done" }
];

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.push(action.payload);
    },
    updateState: (state, action) => {
      const { id, newState } = action.payload;
      const task = state.find(t => t.id === id);
      if (task) task.state = newState;
    }
  }
});

export const { addTask, updateState } = taskSlice.actions;
export default taskSlice.reducer;
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import axios from "axios";

export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

const API_URL = "http://localhost:3001/todos";

export const fetchTodos = createAsyncThunk<Todo[]>(
  "todos/fetchTodos",
  async () => {
    const response = await axios.get<Todo[]>(API_URL);
    return response.data;
  }
);

export const addTodoAsync = createAsyncThunk<Todo, string>(
  "todos/addTodoAsync",
  async (text) => {
    const response = await axios.post<Todo>(API_URL, {
      text,
      completed: false,
    });
    return response.data;
  }
);

export const toggleTodoAsync = createAsyncThunk<Todo, Todo>(
  "todos/toggleTodoAsync",
  async (todo) => {
    const response = await axios.patch<Todo>(`${API_URL}/${todo.id}`, {
      completed: !todo.completed,
    });
    return response.data;
  }
);

export const clearCompletedAsync = createAsyncThunk<number[], Todo[]>(
  "todos/clearCompletedAsync",
  async (todos) => {
    const completed = todos.filter((t) => t.completed);
    await Promise.all(
      completed.map((todo) => axios.delete(`${API_URL}/${todo.id}`))
    );
    return completed.map((t) => t.id);
  }
);

type TodosState = {
  items: Todo[];
  status: "idle" | "loading" | "succeeded" | "failed";
};

const initialState: TodosState = {
  items: [],
  status: "idle",
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state) => {
        state.status = "failed";
      })
      .addCase(addTodoAsync.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(toggleTodoAsync.fulfilled, (state, action) => {
        const idx = state.items.findIndex((t) => t.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(clearCompletedAsync.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => !action.payload.includes(t.id));
      });
  },
});

export default todosSlice.reducer;

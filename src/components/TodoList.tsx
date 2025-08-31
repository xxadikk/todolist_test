import React from "react";
import { List, Checkbox, Typography, Empty } from "antd";
import type { Todo } from "../store/todosSlice";

const { Text } = Typography;

interface TodoListProps {
  todos: Todo[];
  onToggle: (todo: Todo) => void;
  loading: boolean;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, loading }) =>
  loading ? (
    <div style={{ textAlign: "center", margin: 20 }}>
      <span>Загрузка...</span>
    </div>
  ) : (
    <List
      locale={{
        emptyText: <Empty description="Нет задач" />,
      }}
      bordered
      dataSource={todos}
      renderItem={(item) => (
        <List.Item
          style={{
            display: "flex",
            alignItems: "center",
            background: "#fff",
            border: "none",
            borderBottom: "1px solid #ededed",
            padding: "16px 24px",
          }}
        >
          <Checkbox
            checked={item.completed}
            onChange={() => onToggle(item)}
            style={{ marginRight: 16, width: 24, height: 24 }}
          />
          <Text
            delete={item.completed}
            style={{
              fontSize: 24,
              color: item.completed ? "#d9d9d9" : "#4d4d4d",
            }}
          >
            {item.text}
          </Text>
        </List.Item>
      )}
      style={{
        background: "#fff",
        marginBottom: 0,
        borderEndEndRadius: "0",
        borderEndStartRadius: "0",
      }}
    />
  );

export default TodoList;

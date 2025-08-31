import React from "react";
import { Button, Space } from "antd";

interface TodoFooterProps {
  itemsLeft: number;
  filter: "all" | "active" | "completed";
  setFilter: (f: "all" | "active" | "completed") => void;
  onClearCompleted: () => void;
}

const TodoFooter: React.FC<TodoFooterProps> = ({
  itemsLeft,
  filter,
  setFilter,
  onClearCompleted,
}) => (
  <footer
    style={{
      background: "#fff",
      padding: "10px 24px",
      fontSize: 14,
      color: "#777",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottomLeftRadius: 4,
      borderBottomRightRadius: 4,
    }}
  >
    <span>Осталось: {itemsLeft}</span>
    <Space>
      <Button
        type={filter === "all" ? "primary" : "default"}
        size="small"
        onClick={() => setFilter("all")}
      >
        Все
      </Button>
      <Button
        type={filter === "active" ? "primary" : "default"}
        size="small"
        onClick={() => setFilter("active")}
      >
        Активные
      </Button>
      <Button
        type={filter === "completed" ? "primary" : "default"}
        size="small"
        onClick={() => setFilter("completed")}
      >
        Сделанные
      </Button>
    </Space>
    <Button type="link" danger onClick={onClearCompleted}>
      Очистить сделанные
    </Button>
  </footer>
);

export default TodoFooter;

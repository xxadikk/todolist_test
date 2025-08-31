import React from "react";
import { Input, Button } from "antd";

interface TodoInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAdd: () => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ value, onChange, onAdd }) => (
  <div className="input-container">
    <Input.Group compact>
      <Input
        size="large"
        style={{ width: "calc(101% - 110px)" }}
        placeholder="Введите задачу"
        value={value}
        onChange={onChange}
        onPressEnter={onAdd}
      />
      <Button onClick={onAdd} type="primary" size="large">
        Добавить
      </Button>
    </Input.Group>
  </div>
);

export default TodoInput;

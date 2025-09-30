import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Alert,
  ListGroup,
} from "react-bootstrap";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (task.trim() === "") {
      setShowAlert(true);
      return;
    }
    if (todos.some((todo) => todo.text === task.trim())) {
      setShowAlert(true);
      return;
    }
    setShowAlert(false);

    const newTodo: Todo = {
      id: Date.now(),
      text: task,
      completed: false,
    };
    console.log(newTodo);

    setTodos([...todos, newTodo]);
    setTask("");
  };

  const toggleComplete = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card className="shadow-lg">
            <Card.Header className="bg-primary text-white">
              <h4 className="mb-0"> To-Do List</h4>
            </Card.Header>
            <Card.Body>
              {/* Alert */}
              {showAlert && (
                <Alert
                  variant="warning"
                  onClose={() => setShowAlert(false)}
                  dismissible
                >
                  Please enter a task!
                </Alert>
              )}

              {/* Input Form */}
              <Form className="d-flex mb-3" onSubmit={addTodo}>
                <Form.Control
                  type="text"
                  placeholder="Enter a new task..."
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  className="me-2"
                />
                <Button variant="success" type="submit">
                  Add
                </Button>
              </Form>

              {/* Task List */}
              <ListGroup>
                {todos.map((todo) => (
                  <ListGroup.Item
                    key={todo.id}
                    className="d-flex justify-content-between align-items-center"
                    variant={todo.completed ? "success" : undefined}
                  >
                    <span
                      style={{
                        textDecoration: todo.completed ? "line-through" : "none",
                      }}
                    >
                      {todo.text}
                    </span>
                    <div>
                      <Button
                        size="sm"
                        variant={todo.completed ? "secondary" : "outline-success"}
                        className="me-2"
                        onClick={() => toggleComplete(todo.id)}
                      >
                        ✔
                      </Button>
                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => deleteTodo(todo.id)}
                      >
                        ✖
                      </Button>
                    </div>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

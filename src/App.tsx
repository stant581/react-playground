import { useState, useEffect } from 'react';
import Counter from './states';
import ToggleMessage from './conditional';
import TodoApp from './todo';
import ColorPicker from './reactBootstrap';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Card from 'react-bootstrap/Card';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import {BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';

// Static Component 
// Does not change
function Welcome() {
  return (
    <h3> Welcome to the First React class</h3>
  )
}


// Component with variable
function Greet() {
  const name = "Besant"
  return (
    <div>
      <p> Hello, {name}</p>
    </div>
  )
}


// Created a Component that updates real-time
function TimeNow() {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString());
 
  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(id);
  }, []);
 
  return <p>The current time is {time}</p>;
}

// Nested Components

function About() {
    return (    
    <div>      
      <h2>About React</h2>      
      <p>React is a JavaScript library for building UIs.</p>    
      </div>  
      );
    }

  // Props
  function Team({ member_count }: { member_count: number }) {
    return (
      <h3> Member Count here : {member_count}</h3>
      // Fetch member_count
    );
  }

  // Conditional Rendering
  function GetDiscount( {isMember} : {isMember: boolean}){
    return (
      <>
      {isMember ? <p> You get a discount </p> : <p> No Discount</p>}
      </>
    );
  }

  // Style in Components

  function StyledComponent() {
    const headingStyle = {
      color: 'blue',
      fontSize: '24px',
      textAlign: 'center' as const,
      margin: '20px 0'
    };
    return (
      <h2 style={headingStyle}>Styled Component</h2>
    );
  }

// Define a type for the props

type TestProps = {
  message: string;
  time: Date;
  seq: number;
}

// Deine an Interface for Props

interface TestPropsInterface {
  message: string;
  time: Date;
  seq: number;
}
// Extending the Interface
interface TestProps2 extends TestPropsInterface {
  username : string;
}

// Adding the extra property

type TestPropstype = TestProps & {
  username: string;
}

// Component with Props and TypeScript
function TestMessage({ message, time, seq }: TestProps) {
  return (
    <>
      <p>{seq}. {message} at {time.toLocaleTimeString()}</p>
    </>
  );
}

// List and Keys in Components
function ItemList() {
  const items = ['Item 1', 'Item 2', 'Item 3'];
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

type ProductCard = {
  title: string;
  price: number;
  isStock: boolean;
  bio?: string;
}

function Product({title, price, isStock, bio}: ProductCard){
  return (
    <>
    <h2>{title}</h2>
    <p> Price : {price}</p>
    <p> {isStock ? "In Stock" : "Out of Stock"}</p>
    <p> Bio : {bio} </p>
    </>
  )
}

function ButtonsExample() {
return (
  <div className="p-3">
    <Button variant="primary" className="me-2">Primary</Button>
    <Button variant="success" className="me-2">Success</Button>
    <Button variant="danger">Danger</Button>
  </div>
  );
}

function AlertsExample() {
  return (
    <div className="p-3">
      <Alert variant="success"> Task added successfully!</Alert>
      <Alert variant="warning"> Please fill all required fields.</Alert>
      <Alert variant="danger"> Error saving data!</Alert>
    </div>
  );
}

function CardsExample() {
  return (
    <div className='text-center'>
    <Card style={{ width: "20rem" }} className="m-3">
    <Card.Img variant="top" src="https://s3.amazonaws.com/freecodecamp/relaxing-cat.jpg" />
    <Card.Body>
    <Card.Title>A Cute Cat</Card.Title>
    <Card.Text>
      The cat is looking at you.
    </Card.Text>
    <Button variant="primary">Learn More</Button>
    </Card.Body>
    </Card>
    </div>
  );
}

function NavbarExample() {
  return (
    <BrowserRouter>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand as={Link} to="/">My App</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
              <Nav.Link as={Link} to="/cards">Cards</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/about" element={<About />} />
        <Route path="/cards" element= {<CardsExample />} />
      </Routes>
    </BrowserRouter>
  );
}

function ModalExample() {
const [show, setShow] = useState(false);
  return (
    <>
      <Button onClick={() => setShow(true)}>Open Modal</Button>
      <Modal show={show} onHide={() => setShow(false)}>
      <Modal.Header closeButton>
      <Modal.Title>Modal Title</Modal.Title>
      </Modal.Header>
      <Modal.Body>This is modal content!</Modal.Body>
      <Modal.Footer>
      <Button variant="secondary" onClick={() =>
      setShow(false)}>Close</Button>
      <Button variant="primary">Save Changes</Button>
      </Modal.Footer>
      </Modal>
    </>
  );
}


function App() {
  return (
    <div className='text-center' style={{ margin: 'auto'}}>
      <NavbarExample />
      <Greet />
      <TodoApp />
      <TimeNow />
     
    </div>

  )
}

export default App

import Form from 'react-bootstrap/Form';

export default function ColorPicker() {
  return (
    <div className='text-center'>
      <Form.Label htmlFor="exampleColorInput">Color picker</Form.Label>
      <Form.Control
        type="color"
        id="exampleColorInput"
        defaultValue="#563d7c"
        title="Choose your color"
        style={{ width: '10px', height: '10px', margin: 'auto', caretShape: 'block' }}
      />
    </div>
  );
}
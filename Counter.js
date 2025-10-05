import { Component, useState } from 'react';

// Child Component untuk display (menggunakan props)
function CounterDisplay({ count, onIncrement, onDecrement }) {
  return (
    <div>
      <h2 style={{ fontSize: '20px', fontWeight: 'bold' }}>Counter</h2>
      <div style={{ fontSize: '32px', margin: '10px 0' }}>{count}</div>
      <button onClick={onDecrement} style={{ marginRight: '5px', padding: '5px 15px', border: '1px solid black' }}>- 1</button>
      <button onClick={onIncrement} style={{ padding: '5px 15px', border: '1px solid black' }}>+ 1</button>
    </div>
  );
}

// 1. FUNCTIONAL COMPONENT dengan Hooks
function FunctionalCounter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ padding: '20px', borderBottom: '2px solid #ccc' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '10px' }}>
        Pengenalan React Tingkat Dasar
      </h1>
      <h3 style={{ fontSize: '18px', color: '#0066cc', marginBottom: '15px' }}>
        (Functional Component)
      </h3>
      
      <CounterDisplay 
        count={count}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
      />
    </div>
  );
}

// 2. CLASS COMPONENT
class ClassCounter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0
    };
  }

  handleIncrement = () => {
    this.setState({ count: this.state.count + 1 });
  };

  handleDecrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  render() {
    return (
      <div style={{ padding: '20px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '10px' }}>
          Pengenalan React Tingkat Dasar
        </h1>
        <h3 style={{ fontSize: '18px', color: '#009900', marginBottom: '15px' }}>
          (Class Component)
        </h3>
        
        <CounterDisplay 
          count={this.state.count}
          onIncrement={this.handleIncrement}
          onDecrement={this.handleDecrement}
        />
      </div>
    );
  }
}

// Main App Component
export default function App() {
  return (
    <div>
      <FunctionalCounter />
      <ClassCounter />
    </div>
  );
}
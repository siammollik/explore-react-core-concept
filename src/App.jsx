import Counter from './counter';
import Batsman from './Batsman'
import Boller from './Boller'
import './App.css'

function App() {
  function handleClick(){
    alert('i am clicked')
  }
  const click3 = () => alert('clicked 3')

  const handleAdd5 = (num) =>{
    const NewNumber = num+5;
    alert(NewNumber);
  }
  return (
    <>
      <h1>explore React</h1>
      <button onClick={handleClick}>Click 1</button>
      <button onClick={function handleClick3(){
        alert('Clicked 2')
      }}>Click 2</button>
      <button onClick={click3}>Click 3</button>
      <button onClick={()=> alert('Clicked 4')}>Click 4</button>
      <button onClick={() => handleAdd5(20)}>Click 5</button>

      <Batsman></Batsman>
      <Boller></Boller>
      <Counter></Counter>
    </>
  )
}

export default App

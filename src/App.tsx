import Buttons from "./components/Buttons"

function App() {
 
  return (
    <>
       <h1>Hello, TypeScript with React</h1>
        <Buttons title="My Button" onClick={()=>{alert("ok")}}/>
        <Buttons title={1} isValid={true}/>
    </>
  )
}

export default App

import './App.scss'
function App(){
  function handleDark(){
    document.body.style.background = "Black"
    document.body.style.color = "White"
  }
  return(
    <div className="App">
      <button onClick={handleDark}>Dark</button>
      <form>
        <h1>Login Here</h1>
        <input type="email" placeholder="Enter your Email"/>
        <input type="password" placeholder="Enter your Password"/>
        <button>Submit</button>
      </form>
    </div>
  )
}
export default App














import './App.css'

function toCollection () {
  console.log("to the collection")
}
function shopBags () {
  console.log("shop all bags")
}


function App() {
  return (
      <>
      <h1>Handbags & Purses</h1>
      <nav>
        <button type="button" onClick={toCollection}> to the collection </button>
        <button type="button" onClick={shopBags}> shop all bags </button>
        <button type="button" disabled> pre-orders </button>
      </nav>
      </>
  )
}

export default App

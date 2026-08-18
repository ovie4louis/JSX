const greet = "Hello"
const name = "John"
const date = new Date()

const Greeting = () => {
  return (
    <div>
        <h1>{greet}</h1>
        <h1>Name: {name}</h1>
        <p>date: {date.getDate()}</p>
    </div>
  )
}

export default Greeting
const List1 = () => {

    const numbers = [1,2,3,4,5,6,7,8,9,10]

  return (
    <main>
        {numbers.map(number => (
                <ul key={number}>
                    <li>{number}</li>
                </ul>
            ))
        }
    </main>
  )
}

export default List1
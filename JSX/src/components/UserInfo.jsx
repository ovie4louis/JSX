const UserInfo = () => {

const UserInfo = [
    {
        name : "Ovie",
        email : "ovie@gmail.com",
        location : "Nigeria"
    }, 
    {
        name : "louis",
        email : "louis@gmail.com",
        location : "Lagos"
    },
    {
        name : "Enakarhire",
        email : "enakarhire@gmail.com",
        location : "Delta"
    }
]

  return (
    <div>
        {
            UserInfo.map(({name, email, location}) =>(
               <ul key={Math.random()}>
                <li>{name}</li>
                <li>{email}</li>
                <li>{location}</li>

               </ul> 
            ) )
        }
    </div>
  )
}

export default UserInfo
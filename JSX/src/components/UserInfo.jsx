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
            UserInfo.map(user =>(
               <ul key={Math.random()}>
                <li>{user.name}</li>
                <li>{user.email}</li>
                <li>{user.location}</li>

               </ul> 
            ) )
        }
    </div>
  )
}

export default UserInfo
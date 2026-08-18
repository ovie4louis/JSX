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
    }
]

  return (
    <div>
        {
            UserInfo.map(user =>(
               <ul key={Math.random()}>
                <li>{user.name}</li>
                <li>{user.email}</li>

               </ul> 
            ) )
        }
    </div>
  )
}

export default UserInfo
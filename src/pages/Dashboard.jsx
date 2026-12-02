import { Link } from 'react-router'
import { useAuth } from "../context/AuthContext"

function Dashboard({  }) {
  const {user} = useAuth()
  return (
    <div>
        <h1>Welcome {user.username}</h1>

                      <Link to={`/restaurants/create`}>Create Restaurant</Link>{" "}

    </div>
  )
}

export default Dashboard
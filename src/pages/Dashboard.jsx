import { Link } from 'react-router'
import { useAuth } from "../context/AuthContext"

function Dashboard({  }) {
  const {user} = useAuth()
  return (
    <div className="dashboard-page">
        <p className="eyebrow">WELCOME TO QUICK BITE</p>
        <h1>Good to see you, <span>{user.username}.</span></h1>
        <p className="page-intro">Ready to find a new favorite or share your own?</p>
        <Link to="/restaurants/create">Create Restaurant</Link>
    </div>
  )
}

export default Dashboard
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

function UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => {
        setUser(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching user:', err)
        setLoading(false)
      })
  }, [id])

  if (loading) return <div className="loading">Loading...</div>
  if (!user) return <div className="error">User not found</div>

  return (
    <div className="user-detail">
      <header className="header">
        <h1>BuyerForeSight</h1>
        <Link to="/" className="back-link">← Back to Dashboard</Link>
      </header>

      <div className="detail-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {user.name.charAt(0)}
          </div>
          <div className="profile-info">
            <h3>{user.name}</h3>
            <p>@{user.username}</p>
          </div>
        </div>

        <div className="detail-section">
          <h2>Contact Information</h2>
          <div className="detail-grid">
            <div className="detail-item">
              <label>Email</label>
              <span>{user.email}</span>
            </div>
            <div className="detail-item">
              <label>Phone</label>
              <span>{user.phone}</span>
            </div>
            <div className="detail-item">
              <label>Website</label>
              <span>{user.website}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h2>Address</h2>
          <div className="detail-grid">
            <div className="detail-item full-width">
              <label>Full Address</label>
              <span>{user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}</span>
            </div>
            <div className="detail-item">
              <label>City</label>
              <span>{user.address.city}</span>
            </div>
            <div className="detail-item">
              <label>Zipcode</label>
              <span>{user.address.zipcode}</span>
            </div>
            <div className="detail-item">
              <label>Geo Location</label>
              <span>{user.address.geo.lat}, {user.address.geo.lng}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h2>Company</h2>
          <div className="detail-grid">
            <div className="detail-item">
              <label>Company Name</label>
              <span>{user.company.name}</span>
            </div>
            <div className="detail-item">
              <label>Catchphrase</label>
              <span>{user.company.catchPhrase}</span>
            </div>
            <div className="detail-item">
              <label>Business</label>
              <span>{user.company.bs}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDetail
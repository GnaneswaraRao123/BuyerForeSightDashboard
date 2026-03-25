import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Dashboard() {
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [sortField, setSortField] = useState('name')
  const [sortDirection, setSortDirection] = useState('asc')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching users:', err)
        setLoading(false)
      })
  }, [])

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let aVal = sortField === 'name' ? a.name : a.company.name
    let bVal = sortField === 'name' ? b.name : b.company.name
    const comparison = aVal.localeCompare(bVal)
    return sortDirection === 'asc' ? comparison : -comparison
  })

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <span className="sort-icon">⇅</span>
    return <span className="sort-icon">{sortDirection === 'asc' ? '↑' : '↓'}</span>
  }

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className="dashboard">
      <header className="header">
        <h1>BuyerForeSight</h1>
      </header>

      <div className="controls">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="table-container">
      <table className="user-table">
        <thead>
          <tr>
            <th onClick={() => handleSort('name')} className="sortable">
              Name <SortIcon field="name" />
            </th>
            <th>Email</th>
            <th>Phone</th>
            <th onClick={() => handleSort('company')} className="sortable">
              Company <SortIcon field="company" />
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedUsers.map(user => (
            <tr key={user.id}>
              <td>
                <Link to={`/user/${user.id}`} className="user-link">
                  {user.name}
                </Link>
              </td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      {sortedUsers.length === 0 && (
        <div className="no-results">No users found</div>
      )}
    </div>
  )
}

export default Dashboard

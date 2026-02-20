import { useUserStore } from '../store/userFetch'
import './UserList.css'

const UserList = () => {
    const users = useUserStore((s) => s.users)
    const searchTerm = useUserStore((s) => s.searchTerm)
    const selectedUser = useUserStore((s) => s.selectedUser)
    const setSelectedUser = useUserStore((s) => s.setSelectedUser)

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    if (filteredUsers.length === 0) {
        return (
            <div className="no-users">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                <p>No users found</p>
                <span>Try a different search term</span>
            </div>
        )
    }

    return (
        <div className="user-list-container">
            <div className="user-count">
                DISPLAYING {filteredUsers.length} USER{filteredUsers.length !== 1 ? 'S' : ''}
            </div>
            <div className="user-list">
                {filteredUsers.map((user) => {
                    const isSelected = selectedUser?.id === user.id
                    const initials = user.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()
                        .slice(0, 2)

                    return (
                        <div
                            key={user.id}
                            className={`user-card ${isSelected ? 'selected' : ''}`}
                            onClick={() => setSelectedUser(user)}
                        >
                            <div className={`avatar ${isSelected ? 'avatar-selected' : ''}`}>
                                {initials}
                            </div>
                            <div className="user-info">
                                <div className="user-name">{user.name}</div>
                                <div className="user-email">{user.email}</div>
                                <div className="user-city">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
                                    </svg>
                                    {user.address.city}
                                </div>
                            </div>
                            {isSelected && (
                                <div className="selected-indicator">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#4a7cff">
                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default UserList

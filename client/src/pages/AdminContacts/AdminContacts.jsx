import { useState, useEffect } from 'react'
import PageBanner from '../../components/PageBanner/PageBanner'
import { contactsAPI } from '../../services/api'

const AdminContacts = () => {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchContacts()
  }, [filter])

  const fetchContacts = async () => {
    try {
      setLoading(true)
      const params = filter !== 'all' ? { status: filter } : {}
      const response = await contactsAPI.getAll(params)
      setContacts(response.data || [])
      setError(null)
    } catch (err) {
      setError(err.message || 'Failed to fetch contacts')
      console.error('Error fetching contacts:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (contactId, newStatus) => {
    try {
      await contactsAPI.update(contactId, { status: newStatus })
      
      // Update local state
      const updatedContacts = contacts.map(contact =>
        contact._id === contactId ? { ...contact, status: newStatus } : contact
      )
      setContacts(updatedContacts)
      
      alert(`Contact marked as ${newStatus}!`)
    } catch (err) {
      console.error('Error updating contact:', err)
      alert('Failed to update contact status. Please try again.')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'new':
        return 'bg-blue-100 text-blue-800'
      case 'read':
        return 'bg-yellow-100 text-yellow-800'
      case 'replied':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <>
        <PageBanner 
          title="Contact Messages" 
          subtitle="Manage customer inquiries"
          image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=2070&q=80"
        />
        <div className="container py-16">
          <div className="flex justify-center items-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading contacts...</p>
            </div>
          </div>
        </div>
      </>
    )
  }

  if (error) {
    return (
      <>
        <PageBanner 
          title="Contact Messages" 
          subtitle="Manage customer inquiries"
          image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=2070&q=80"
        />
        <div className="container py-16">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-red-800 mb-2">Error Loading Contacts</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <button 
              onClick={fetchContacts}
              className="btn btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <PageBanner 
        title="Contact Messages" 
        subtitle="Manage customer inquiries"
        image="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&w=2070&q=80"
      />

      <div className="container py-16">
        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({contacts.length})
            </button>
            <button
              onClick={() => setFilter('new')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                filter === 'new'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              New
            </button>
            <button
              onClick={() => setFilter('read')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                filter === 'read'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Read
            </button>
            <button
              onClick={() => setFilter('replied')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                filter === 'replied'
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Replied
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-blue-500 mb-2">
              {contacts.filter(c => c.status === 'new').length}
            </div>
            <div className="text-gray-600">New Messages</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-yellow-500 mb-2">
              {contacts.filter(c => c.status === 'read').length}
            </div>
            <div className="text-gray-600">Read</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-green-500 mb-2">
              {contacts.filter(c => c.status === 'replied').length}
            </div>
            <div className="text-gray-600">Replied</div>
          </div>
        </div>

        {/* Contacts List */}
        {contacts.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <svg 
              className="w-20 h-20 text-gray-300 mx-auto mb-4"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No messages</h3>
            <p className="text-gray-500">No contact messages to display</p>
          </div>
        ) : (
          <div className="space-y-4">
            {contacts.map((contact) => (
              <div key={contact._id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-800">{contact.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(contact.status)}`}>
                        {contact.status.charAt(0).toUpperCase() + contact.status.slice(1)}
                      </span>
                    </div>
                    <p className="text-gray-600">{contact.email}</p>
                    <p className="text-sm text-gray-500">{formatDate(contact.createdAt)}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Subject:</h4>
                  <p className="text-gray-800">{contact.subject}</p>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Message:</h4>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded">{contact.message}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t">
                  {contact.status === 'new' && (
                    <button
                      onClick={() => handleStatusUpdate(contact._id, 'read')}
                      className="px-4 py-2 bg-yellow-500 text-white rounded-md text-sm hover:bg-yellow-600 transition-colors"
                    >
                      Mark as Read
                    </button>
                  )}
                  {(contact.status === 'new' || contact.status === 'read') && (
                    <button
                      onClick={() => handleStatusUpdate(contact._id, 'replied')}
                      className="px-4 py-2 bg-green-500 text-white rounded-md text-sm hover:bg-green-600 transition-colors"
                    >
                      Mark as Replied
                    </button>
                  )}
                  <a
                    href={`mailto:${contact.email}?subject=Re: ${contact.subject}`}
                    className="px-4 py-2 bg-primary text-white rounded-md text-sm hover:bg-primary-dark transition-colors"
                  >
                    Reply via Email
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default AdminContacts

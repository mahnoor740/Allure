import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Admin.css';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [perfumes, setPerfumes] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [newPerfume, setNewPerfume] = useState({
    name: '', rating: '', categories: '', price: '',
    perfume_des: '', allergens: '', target_gender: '', image_url: '',
  });

  const [editingPerfume, setEditingPerfume] = useState(null);

  // API calls
  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders/get/all');
      setOrders(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/users/get/all');
      setUsers(res.data.data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  const fetchPerfumes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/perfumes/get/all');
      setPerfumes(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching perfumes:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchUsers();
    fetchPerfumes();
  }, []);

  const handleEdit = (order) => setSelectedOrder({ ...order });

  const handleStatusChange = (e) =>
    setSelectedOrder({ ...selectedOrder, status: e.target.value });

  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:5000/api/orders/edit/${selectedOrder.order_id}`, selectedOrder);
      setSelectedOrder(null);
      fetchOrders();
      alert('Order updated successfully');
    } catch (error) {
      console.error("Error updating order:", error);
      alert('Failed to update order');
    }
  };

  const deletePerfume = async (id) => {
    if (window.confirm("Are you sure you want to delete this perfume?")) {
      try {
        await axios.delete(`http://localhost:5000/api/perfumes/delete/${id}`);
        fetchPerfumes();
      } catch (err) {
        console.error("Error deleting perfume:", err);
      }
    }
  };

  const savePerfumeEdit = async () => {
    try {
      await axios.put(`http://localhost:5000/api/perfumes/edit/${editingPerfume.perfume_id}`, editingPerfume);
      setEditingPerfume(null);
      fetchPerfumes();
    } catch (err) {
      console.error("Error updating perfume:", err);
    }
  };

  const addPerfume = async () => {
    try {
      await axios.post('http://localhost:5000/api/perfumes/add/new', newPerfume);
      fetchPerfumes();
      setNewPerfume({
        name: '', rating: '', categories: '', price: '',
        perfume_des: '', allergens: '', target_gender: '', image_url: '',
      });
    } catch (err) {
      console.error("Error adding perfume:", err);
    }
  };

  const renderDashboard = () => {
    const totalOrders = orders.length;
    const completedOrders = orders.filter(order => order.status === 'Delivered').length;
    const activeOrders = orders.filter(order => order.status !== 'Delivered').length;
    const totalUsers = users.length;

    return (
      <div>
        <div className="dash">Dashboard Overview</div>
        <div className="dashboard-stats">
          <div className="stat-item"><h3>Total Orders</h3><p>{totalOrders}</p></div>
          <div className="stat-item"><h3>Active Orders</h3><p>{activeOrders}</p></div>
          <div className="stat-item"><h3>Completed Orders</h3><p>{completedOrders}</p></div>
          <div className="stat-item"><h3>Total Users</h3><p>{totalUsers}</p></div>
        </div>
      </div>
    );
  };

  const renderOrders = () => (
    <div>
      <h1>All Orders</h1>
      <table className="order-table">
        <thead>
          <tr><th>Order ID</th><th>User ID</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.order_id}>
              <td>{order.order_id}</td>
              <td>{order.user_id}</td>
              <td>
                {selectedOrder?.order_id === order.order_id ? (
                  <select className="custom-status-dropdown" value={selectedOrder.status} onChange={handleStatusChange} >                          
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                ) : (
                  order.status
                )}
              </td>
              <td>
                {selectedOrder?.order_id === order.order_id ? (
                  <>
                    <button onClick={handleSave}>Save</button>
                    <button onClick={() => setSelectedOrder(null)}>Cancel</button>
                  </>
                ) : (
                  <button onClick={() => handleEdit(order)}>Edit</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedOrder && (
        <div className="order-details">
          <h2>Order Details - #{selectedOrder.order_id}</h2>
          <p><strong>User ID:</strong> {selectedOrder.user_id}</p>
          <p><strong>Status:</strong> {selectedOrder.status}</p>
          <button onClick={() => setSelectedOrder(null)}>Close</button>
        </div>
      )}
    </div>
  );

  const renderUsers = () => (
    <>
      <h1>Users</h1>
      <table className="user-table">
        <thead><tr><th>ID</th><th>Name</th><th>Email</th></tr></thead>
        <tbody>
          {users.map(user => (
            <tr key={user.user_id}>
              <td>{user.user_id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );

  const renderProducts = () => (
    <>
      <h1>Products</h1>
      <div className="add-form">
        <h3>Add New Perfume</h3>
        <div className="form-row">
          {Object.keys(newPerfume).map(field => (
            <input
              key={field}
              placeholder={field}
              value={newPerfume[field]}
              onChange={(e) => setNewPerfume({ ...newPerfume, [field]: e.target.value })}
              className="input-field"
            />
          ))}
        </div>
        <button className="submit-btn" onClick={addPerfume}>Add Perfume</button>
      </div>

      <table className="order-table">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Image</th><th>Price</th><th>Allergens</th><th>Gender</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {perfumes.map(p => (
            <React.Fragment key={p.perfume_id}>
              <tr className={editingPerfume?.perfume_id === p.perfume_id ? 'highlight-row' : ''}>
                <td>{p.perfume_id}</td>
                <td>{p.name}</td>
                <td><img src={p.image_url} alt={p.name} height="50" /></td>
                <td>${p.price}</td>
                <td>{p.allergens}</td>
                <td>{p.target_gender}</td>
                <td>
                  <button onClick={() => setEditingPerfume(p)}>Edit</button>
                  <button onClick={() => deletePerfume(p.perfume_id)} className="delete">Delete</button>
                </td>
              </tr>
              {editingPerfume?.perfume_id === p.perfume_id && (
                <tr>
                  <td colSpan="7">
                    <div className="edit-panel">
                      {Object.keys(editingPerfume).map(field => (
                        <input
                          key={field}
                          value={editingPerfume[field]}
                          onChange={(e) => setEditingPerfume({ ...editingPerfume, [field]: e.target.value })}
                          placeholder={field}
                          className="input-field"
                        />
                      ))}
                      <button onClick={savePerfumeEdit}>Save</button>
                      <button onClick={() => setEditingPerfume(null)} className="cancel">Cancel</button>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </>
  );

  return (
    <div className="admin-wrapper">
      

      <aside className={`sidebar ${isSidebarOpen ? 'open' : 'collapsed'}`}>
        <h2>{isSidebarOpen ? 'ADMIN PANEL' : ''}</h2>
        <ul>
          {['Dashboard', 'Orders', 'Users', 'Products'].map((item) => (
            <li
              key={item}
              className={activeMenu === item ? 'active' : ''}
              onClick={() => setActiveMenu(item)}
              data-icon={
                item === 'Dashboard' ? 'dashboard' :
                item === 'Orders' ? 'local_shipping' :
                item === 'Users' ? 'people' :
                item === 'Products' ? 'inventory' : ''
              }
            >
              {isSidebarOpen ? item : ''}
            </li>
          ))}
        </ul>
      </aside>

      <main className="main-content">
        {activeMenu === 'Dashboard' && renderDashboard()}
        {activeMenu === 'Orders' && renderOrders()}
        {activeMenu === 'Users' && renderUsers()}
        {activeMenu === 'Products' && renderProducts()}
      </main>
    </div>
  );
};

export default AdminDashboard;
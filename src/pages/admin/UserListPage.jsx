import { useEffect, useState } from 'react';
import axios from 'axios';

const UserListPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const token = localStorage.token;
    const fetchData = async () => {
      try {
        const response = await axios.get('https://cmsback.sampaarsh.cloud/admin/users',{headers: {
    'Authorization': `Bearer ${token}`
  }});
        console.log(response.data)
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty dependency array means this runs once on mount

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <table style={{marginTop:"8vh"}}>
      <thead>
       <tr>
        <th>Name</th>
       <th>Email</th>
       <th>Role</th>
       <th>Phone</th>
       </tr>
      </thead>
      <tbody>
        {data.map(item => (
          <tr>
            <td>{item.name}</td>
            <td>{item.email}</td>
            <td>{item.role}</td>
            <td>{(item.phone)?item.phone:"-"}</td>
          </tr>
      ))}
      </tbody>
      
    </table>
  );
}

export default UserListPage
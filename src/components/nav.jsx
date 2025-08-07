import { Link } from 'react-router-dom';

function Nav() {
  return (
    <div style={{ display:'flex', padding: '10px', backgroundColor: '#73dfd6ff'}}>
      <ul style={{ display:'flex' , listStyleType: 'none', margin: 0, padding: 0 ,  justifyContent: 'space-around', width: '100%' }}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/dashBord">Dashboard</Link></li>
      </ul>
    </div>
  );
}

export default Nav;

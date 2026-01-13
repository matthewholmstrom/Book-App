import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="dashboard-sidebar">
      <ul>
        <li className="list-item">
          <i className="fa-solid fa-globe sidebar-icon"></i> 
          <Link to="/locations">Store Locations</Link>
        </li>
        <li className="list-item">
          <i className="fa-solid fa-book sidebar-icon"></i>
          <Link to="/recommendations">Book Recommendations</Link>
        </li>
        <li className="list-item">
          <i className="fa-solid fa-envelope sidebar-icon"></i>
          <Link to="/inbox">Inbox</Link>
        </li>
        {/* New My Profile Link */}
        <li className="list-item">
          <i className="fa-solid fa-user sidebar-icon"></i>
          <Link to="/myprofile">My Profile</Link>
        </li>
      </ul>
    </div>
  );
}
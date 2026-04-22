import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'active' : '';

  return (
    <aside className="main-sidebar sidebar-dark-primary elevation-4">
      {/* Brand Logo */}
      <Link to="/" className="brand-link">
        <img 
          src="https://adminlte.io/themes/v3/dist/img/AdminLTELogo.png" 
          alt="AdminLTE Logo" 
          className="brand-image img-circle elevation-3" 
          style={{ opacity: '.8' }} 
        />
        <span className="brand-text font-weight-light">AdminLTE 3</span>
      </Link>

      {/* Sidebar */}
      <div className="sidebar">
        {/* Sidebar user panel */}
        <div className="user-panel mt-3 pb-3 mb-3 d-flex">
          <div className="image">
            <img 
              src="https://adminlte.io/themes/v3/dist/img/user2-160x160.jpg" 
              className="img-circle elevation-2" 
              alt="User" 
            />
          </div>
          <div className="info">
            <a href="#" className="d-block">Alexander Pierce</a>
          </div>
        </div>

        {/* Sidebar Search */}
        <div className="form-inline">
          <div className="input-group" data-widget="sidebar-search">
            <input className="form-control form-control-sidebar" type="search" placeholder="Search" aria-label="Search" />
            <div className="input-group-append">
              <button className="btn btn-sidebar">
                <i className="fas fa-search fa-fw"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Menu */}
        <nav className="mt-2">
          <ul className="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">
            <li className="nav-item">
              <Link to="/" className={`nav-link ${isActive('/')}`}>
                <i className="nav-icon fas fa-tachometer-alt"></i>
                <p>Dashboard</p>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/widgets" className={`nav-link ${isActive('/widgets')}`}>
                <i className="nav-icon fas fa-th"></i>
                <p>
                  Widgets
                  <span className="right badge badge-danger">New</span>
                </p>
              </Link>
            </li>
            
            <li className="nav-header">MODULES</li>
            
            <li className="nav-item">
              <Link to="/forms" className={`nav-link ${isActive('/forms')}`}>
                <i className="nav-icon fas fa-edit"></i>
                <p>Forms</p>
              </Link>
            </li>
            
            <li className="nav-item">
              <Link to="/tables" className={`nav-link ${isActive('/tables')}`}>
                <i className="nav-icon fas fa-table"></i>
                <p>Tables</p>
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/calendar" className={`nav-link ${isActive('/calendar')}`}>
                <i className="nav-icon far fa-calendar-alt"></i>
                <p>
                  Calendar
                  <span className="badge badge-info right">2</span>
                </p>
              </Link>
            </li>

            <li className="nav-header">MISCELLANEOUS</li>
            <li className="nav-item">
              <a href="https://adminlte.io/docs/3.1/" className="nav-link">
                <i className="nav-icon fas fa-file"></i>
                <p>Documentation</p>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;

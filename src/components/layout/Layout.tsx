import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  // Close sidebar on route change for mobile
  useEffect(() => {
    if (isMobile) {
      setIsSidebarCollapsed(true);
    }
  }, [location, isMobile]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 992;
      setIsMobile(mobile);
      if (!mobile) {
        // Reset sidebar state for desktop if needed
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) {
      if (!isSidebarCollapsed) {
        document.body.classList.add('sidebar-open');
        document.body.classList.remove('sidebar-collapse');
        document.body.classList.remove('sidebar-closed');
      } else {
        document.body.classList.remove('sidebar-open');
        document.body.classList.add('sidebar-closed');
        document.body.classList.add('sidebar-collapse');
      }
    } else {
      if (isSidebarCollapsed) {
        document.body.classList.add('sidebar-collapse');
        document.body.classList.remove('sidebar-open');
      } else {
        document.body.classList.remove('sidebar-collapse');
        document.body.classList.remove('sidebar-open');
      }
      document.body.classList.remove('sidebar-closed');
    }
  }, [isSidebarCollapsed, isMobile]);

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    const title = path.substring(1);
    return title.charAt(0).toUpperCase() + title.slice(1);
  };

  return (
    <div className="wrapper">
      <Header toggleSidebar={toggleSidebar} />
      <Sidebar />
      {isMobile && !isSidebarCollapsed && (
        <div 
          id="sidebar-overlay" 
          onClick={toggleSidebar}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.1)',
            zIndex: 1037,
            display: 'block'
          }}
        />
      )}
      <div className="content-wrapper">
        <div className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-6">
                <h1 className="m-0">{getPageTitle()}</h1>
              </div>
            </div>
          </div>
        </div>
        <section className="content">
          <div className="container-fluid">
            {children}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;

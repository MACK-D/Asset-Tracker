import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home,
  Tag,
  BarChart3,
  Users,
  Box,
  CheckSquare,
  MapPin,
  Search,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, setIsOpen, isCollapsed, setIsCollapsed }) => {
  const { user, logout, hasRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  const activeTab = location.pathname.substring(1) || 'dashboard';

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: Home,
      roles: ['Admin']
    },
    {
      id: 'assets',
      label: 'Assets',
      icon: Tag,
      roles: ['Admin', 'Asset Manager', 'Viewer']
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: BarChart3,
      roles: ['Admin', 'Asset Manager']
    },
    {
      id: 'users',
      label: 'Users',
      icon: Users,
      roles: ['Admin']
    },
    {
      id: 'asset-assignment',
      label: 'Asset Assignment',
      icon: Box,
      roles: ['Admin']
    },
    {
      id: 'approvals',
      label: 'Approvals',
      icon: CheckSquare,
      roles: ['Admin']
    },
    {
      id: 'locations',
      label: 'Locations',
      icon: MapPin,
      roles: ['Admin', 'Asset Manager']
    },
    {
      id: 'search',
      label: 'Search',
      icon: Search,
      roles: ['Admin', 'Asset Manager', 'Viewer']
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      roles: ['Admin']
    }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    hasRole(item.roles)
  );

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className="h-full flex flex-col">
        {/* Header with Toggle Button */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <div className={`flex items-center ${isCollapsed ? 'justify-center w-full' : 'space-x-3'}`}>
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Tag size={20} className="text-white" />
              </div>
              {!isCollapsed && (
                <h1 className="text-xl font-semibold text-white truncate">AssetTrack</h1>
              )}
            </div>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1 text-gray-400 hover:text-white transition-colors"
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>
          </div>
        </div>

        {/* Scrollable Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {filteredMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <div key={item.id} className="relative group">
                <Link
                  to={`/${item.id}`}
                  onClick={() => setIsOpen(false)}
                  className={`
                    w-full flex items-center rounded-lg text-left
                    transition-all duration-200 group
                    ${isActive 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-300 hover:bg-slate-800 hover:text-white'
                    }
                    ${isCollapsed ? 'justify-center px-2 py-3' : 'space-x-3 px-4 py-3'}
                  `}
                >
                  <Icon 
                    size={20} 
                    className={`
                      transition-colors duration-200 flex-shrink-0
                      ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}
                    `}
                  />
                  {!isCollapsed && (
                    <span className="font-medium truncate">{item.label}</span>
                  )}
                </Link>
                
                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 whitespace-nowrap">
                    {item.label}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Fixed User Profile at Bottom */}
        <div className="mt-auto border-t border-slate-700 p-4">
          <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'}`}>
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-bold text-white">
                {user?.name?.charAt(0)}
              </span>
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-400">{user?.role}</p>
              </div>
            )}
            <button
              onClick={logout}
              className={`p-2 text-gray-400 hover:text-gray-200 transition-colors ${isCollapsed ? 'absolute left-full ml-2 opacity-0 group-hover:opacity-100' : ''}`}
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
import React, { useState, useEffect } from 'react';
import { Box, User, MapPin, ArrowRight } from 'lucide-react';
import { api } from '../api';

const AssetAssignment = () => {
  const [assets, setAssets] = useState([]);
  const [users, setUsers] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAsset, setSelectedAsset] = useState('');
  const [assignmentType, setAssignmentType] = useState('user');
  const [selectedUser, setSelectedUser] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [assetsData, usersData, locationsData] = await Promise.all([
        api.getAssets(),
        api.getUsers(),
        api.getLocations()
      ]);
      setAssets(assetsData);
      setUsers(usersData);
      setLocations(locationsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignment = async (e) => {
    e.preventDefault();
    if (!selectedAsset) return;

    try {
      let result;
      if (assignmentType === 'user' && selectedUser) {
        result = await api.assignAssetToUser(selectedAsset, selectedUser);
      } else if (assignmentType === 'location' && selectedLocation) {
        result = await api.assignAsset(selectedAsset, selectedLocation);
      }

      if (result?.success) {
        // Refresh assets data
        const updatedAssets = await api.getAssets();
        setAssets(updatedAssets);
        
        // Reset form
        setSelectedAsset('');
        setSelectedUser('');
        setSelectedLocation('');
      }
    } catch (error) {
      console.error('Error assigning asset:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Asset Assignment</h1>
          <p className="text-gray-600">Assign assets to users or locations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Assignment Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">New Assignment</h2>
          
          <form onSubmit={handleAssignment} className="space-y-4">
            {/* Select Asset */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Asset *
              </label>
              <select
                required
                value={selectedAsset}
                onChange={(e) => setSelectedAsset(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Choose an asset</option>
                {assets.map(asset => (
                  <option key={asset.id} value={asset.id}>
                    {asset.name} ({asset.id})
                  </option>
                ))}
              </select>
            </div>

            {/* Assignment Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assignment Type
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="user"
                    checked={assignmentType === 'user'}
                    onChange={(e) => setAssignmentType(e.target.value)}
                    className="mr-2"
                  />
                  <User size={16} className="mr-1" />
                  Assign to User
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="location"
                    checked={assignmentType === 'location'}
                    onChange={(e) => setAssignmentType(e.target.value)}
                    className="mr-2"
                  />
                  <MapPin size={16} className="mr-1" />
                  Assign to Location
                </label>
              </div>
            </div>

            {/* User Selection */}
            {assignmentType === 'user' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select User *
                </label>
                <select
                  required
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Choose a user</option>
                  {users.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.role})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Location Selection */}
            {assignmentType === 'location' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Location *
                </label>
                <select
                  required
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Choose a location</option>
                  {locations.map(location => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              type="submit"
              disabled={!selectedAsset || (assignmentType === 'user' && !selectedUser) || (assignmentType === 'location' && !selectedLocation)}
              className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowRight size={16} className="mr-2" />
              Assign Asset
            </button>
          </form>
        </div>

        {/* Current Assignments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Assignments</h2>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {assets.map(asset => (
              <div key={asset.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Box size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{asset.name}</p>
                    <p className="text-xs text-gray-500">{asset.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin size={14} className="mr-1" />
                    {asset.location}
                  </div>
                  {asset.assignedTo && (
                    <div className="flex items-center text-sm text-gray-600 mt-1">
                      <User size={14} className="mr-1" />
                      {asset.assignedTo}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetAssignment;
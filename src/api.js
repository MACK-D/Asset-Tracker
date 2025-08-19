import { users, assets, notifications, locations } from "./mockData";

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Authentication
  login: async (email, password) => {
    await delay(800);
    const user = users.find(u => u.email === email);
    if (user && password === "password123") {
      return { success: true, user };
    }
    return { success: false, error: "Invalid credentials" };
  },

  getCurrentUser: async () => {
    await delay(300);
    return users[0]; // Default to Admin for demo
  },

  // Assets
  getAssets: async () => {
    await delay(500);
    return [...assets];
  },

  addAsset: async (newAsset) => {
    await delay(600);
    const asset = {
      ...newAsset,
      id: `AST-${String(assets.length + 1).padStart(3, '0')}`,
      status: "Pending Approval",
      dateAdded: new Date().toISOString().split('T')[0]
    };
    assets.push(asset);
    
    // Add notification
    notifications.unshift({
      id: notifications.length + 1,
      type: "Asset Added",
      message: `New asset '${asset.name}' added by ${asset.addedBy}`,
      date: new Date().toISOString().split('T')[0],
      read: false
    });
    
    return { success: true, asset };
  },

  updateAsset: async (assetId, updates) => {
    await delay(500);
    const index = assets.findIndex(a => a.id === assetId);
    if (index > -1) {
      assets[index] = { ...assets[index], ...updates };
      return { success: true, asset: assets[index] };
    }
    return { success: false, error: "Asset not found" };
  },

  deleteAsset: async (assetId) => {
    await delay(500);
    const index = assets.findIndex(a => a.id === assetId);
    if (index > -1) {
      const deletedAsset = assets[index];
      assets.splice(index, 1);
      
      // Add notification
      notifications.unshift({
        id: notifications.length + 1,
        type: "Asset Deleted",
        message: `Asset '${deletedAsset.name}' was deleted`,
        date: new Date().toISOString().split('T')[0],
        read: false
      });
      
      return { success: true };
    }
    return { success: false, error: "Asset not found" };
  },

  approveAsset: async (assetId) => {
    await delay(600);
    const asset = assets.find(a => a.id === assetId);
    if (asset) {
      asset.status = "Approved";
      
      // Add notification
      notifications.unshift({
        id: notifications.length + 1,
        type: "Approval",
        message: `Asset '${asset.name}' approved by Admin`,
        date: new Date().toISOString().split('T')[0],
        read: false
      });
      
      return { success: true };
    }
    return { success: false, error: "Asset not found" };
  },

  rejectAsset: async (assetId) => {
    await delay(600);
    const asset = assets.find(a => a.id === assetId);
    if (asset) {
      const assetName = asset.name;
      const index = assets.findIndex(a => a.id === assetId);
      assets.splice(index, 1);
      
      // Add notification
      notifications.unshift({
        id: notifications.length + 1,
        type: "Rejection",
        message: `Asset '${assetName}' rejected by Admin`,
        date: new Date().toISOString().split('T')[0],
        read: false
      });
      
      return { success: true };
    }
    return { success: false, error: "Asset not found" };
  },

  assignAsset: async (assetId, location) => {
    await delay(500);
    const asset = assets.find(a => a.id === assetId);
    if (asset) {
      asset.location = location;
      
      // Add notification
      notifications.unshift({
        id: notifications.length + 1,
        type: "Assignment",
        message: `Asset '${asset.name}' assigned to ${location}`,
        date: new Date().toISOString().split('T')[0],
        read: false
      });
      
      return { success: true };
    }
    return { success: false, error: "Asset not found" };
  },

  // Notifications
  getNotifications: async () => {
    await delay(400);
    return [...notifications];
  },

  markNotificationRead: async (notificationId) => {
    await delay(200);
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      return { success: true };
    }
    return { success: false };
  },

  // Locations
  getLocations: async () => {
    await delay(200);
    return [...locations];
  },

  // Users CRUD
  getUsers: async () => {
    await delay(300);
    return [...users];
  },

  addUser: async (newUser) => {
    await delay(600);
    const user = {
      ...newUser,
      id: users.length + 1
    };
    users.push(user);
    return { success: true, user };
  },

  updateUser: async (userId, updates) => {
    await delay(500);
    const index = users.findIndex(u => u.id === userId);
    if (index > -1) {
      users[index] = { ...users[index], ...updates };
      return { success: true, user: users[index] };
    }
    return { success: false, error: "User not found" };
  },

  deleteUser: async (userId) => {
    await delay(500);
    const index = users.findIndex(u => u.id === userId);
    if (index > -1) {
      users.splice(index, 1);
      return { success: true };
    }
    return { success: false, error: "User not found" };
  },

  // Asset assignment to users
  assignAssetToUser: async (assetId, userId) => {
    await delay(500);
    const asset = assets.find(a => a.id === assetId);
    const user = users.find(u => u.id === parseInt(userId));
    if (asset && user) {
      asset.assignedTo = user.name;
      
      // Add notification
      notifications.unshift({
        id: notifications.length + 1,
        type: "Assignment",
        message: `Asset '${asset.name}' assigned to ${user.name}`,
        date: new Date().toISOString().split('T')[0],
        read: false
      });
      
      return { success: true };
    }
    return { success: false, error: "Asset or user not found" };
  },

  // Location details
  getLocationDetails: async () => {
    await delay(400);
    return locations.map((location, index) => ({
      id: index + 1,
      name: location,
      address: `${location} Address`,
      description: `Description for ${location}`,
      assetCount: assets.filter(a => a.location === location).length
    }));
  },

  addLocation: async (newLocation) => {
    await delay(600);
    const location = {
      ...newLocation,
      id: locations.length + 1,
      assetCount: 0
    };
    locations.push(newLocation.name);
    return { success: true, location };
  },

  updateLocation: async (locationId, updates) => {
    await delay(500);
    // This is a simplified implementation
    return { success: true, location: { ...updates, id: locationId } };
  },

  deleteLocation: async (locationId) => {
    await delay(500);
    // This is a simplified implementation
    return { success: true };
  },

  // Search functionality
  searchAssets: async (searchParams) => {
    await delay(800);
    let filteredAssets = [...assets];
    
    // Apply search filters
    if (searchParams.query) {
      filteredAssets = filteredAssets.filter(asset => 
        asset.name.toLowerCase().includes(searchParams.query.toLowerCase()) ||
        asset.id.toLowerCase().includes(searchParams.query.toLowerCase())
      );
    }
    
    if (searchParams.assetName) {
      filteredAssets = filteredAssets.filter(asset => 
        asset.name.toLowerCase().includes(searchParams.assetName.toLowerCase())
      );
    }
    
    if (searchParams.location) {
      filteredAssets = filteredAssets.filter(asset => 
        asset.location === searchParams.location
      );
    }
    
    if (searchParams.assignedUser) {
      filteredAssets = filteredAssets.filter(asset => 
        asset.assignedTo && asset.assignedTo.toLowerCase().includes(searchParams.assignedUser.toLowerCase())
      );
    }
    
    // Pagination
    const page = searchParams.page || 1;
    const perPage = 10;
    const totalPages = Math.ceil(filteredAssets.length / perPage);
    const startIndex = (page - 1) * perPage;
    const paginatedAssets = filteredAssets.slice(startIndex, startIndex + perPage);
    
    return {
      assets: paginatedAssets,
      totalPages,
      currentPage: page,
      total: filteredAssets.length
    };
  }
};
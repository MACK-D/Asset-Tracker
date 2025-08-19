export const users = [
  { id: 1, name: "Alice Johnson", role: "Admin", email: "alice@company.com" },
  { id: 2, name: "Michael Brown", role: "Asset Manager", email: "michael@company.com" },
  { id: 3, name: "Sarah Lee", role: "Viewer", email: "sarah@company.com" }
];

export const assets = [
  {
    id: "AST-001",
    name: "Dell Latitude Laptop",
    location: "Head Office",
    status: "Approved",
    addedBy: "Michael Brown",
    dateAdded: "2025-01-10"
  },
  {
    id: "AST-002",
    name: "HP LaserJet Printer",
    location: "Branch Office",
    status: "Pending Approval",
    addedBy: "Sarah Lee",
    dateAdded: "2025-01-12"
  },
  {
    id: "AST-003",
    name: "Samsung Projector",
    location: "Head Office",
    status: "Approved",
    addedBy: "Michael Brown",
    dateAdded: "2025-01-08"
  },
  {
    id: "AST-004",
    name: "MacBook Pro",
    location: "Remote",
    status: "Pending Approval",
    addedBy: "Sarah Lee",
    dateAdded: "2025-01-13"
  },
  {
    id: "AST-005",
    name: "iPad Air",
    location: "Branch Office",
    status: "Approved",
    addedBy: "Michael Brown",
    dateAdded: "2025-01-11"
  }
];

export const notifications = [
  { 
    id: 1, 
    type: "Approval", 
    message: "Asset 'Dell Latitude Laptop' approved by Admin", 
    date: "2025-01-15",
    read: false
  },
  { 
    id: 2, 
    type: "Assignment", 
    message: "Asset 'HP LaserJet Printer' assigned to Branch Office", 
    date: "2025-01-14",
    read: false
  },
  { 
    id: 3, 
    type: "Rejection", 
    message: "Asset 'Old Monitor' rejected by Admin", 
    date: "2025-01-13",
    read: true
  },
  { 
    id: 4, 
    type: "Approval", 
    message: "Asset 'Samsung Projector' approved by Admin", 
    date: "2025-01-12",
    read: true
  }
];

export const locations = [
  "Head Office",
  "Branch Office",
  "Remote",
  "Warehouse",
  "Store Room"
];
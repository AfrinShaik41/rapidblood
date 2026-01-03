import { v4 as uuidv4 } from 'uuid';

// Types
export type UserRole = 'admin' | 'bloodbank' | 'seeker' | 'donor';

export interface StoredUser {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  phone?: string;
  createdAt: string;
  bloodBankId?: string; // For blood bank staff
  donorProfile?: DonorProfile;
}

export interface DonorProfile {
  bloodGroup: BloodGroup;
  dateOfBirth: string;
  lastDonation?: string;
  isAvailable: boolean;
  eligibleToDonateSince?: string;
  medicalConditions?: string;
  donations: DonationRecord[];
}

export interface DonationRecord {
  id: string;
  date: string;
  bloodBankId: string;
  bloodBankName: string;
  units: number;
}

export interface BloodBank {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  latitude?: number;
  longitude?: number;
  operatingHours: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export interface BloodInventory {
  id: string;
  bloodBankId: string;
  bloodGroup: BloodGroup;
  unitsAvailable: number;
  lastUpdated: string;
  status: 'available' | 'low' | 'unavailable';
}

export interface DonorRequest {
  id: string;
  donorId: string;
  donorName: string;
  donorEmail: string;
  bloodGroup: BloodGroup;
  bloodBankId: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface BloodRequest {
  id: string;
  seekerId: string;
  seekerName: string;
  seekerPhone: string;
  bloodGroup: BloodGroup;
  unitsNeeded: number;
  urgency: 'normal' | 'urgent' | 'critical';
  hospitalName: string;
  city: string;
  status: 'open' | 'fulfilled' | 'cancelled';
  createdAt: string;
  respondedDonors: string[];
}

export interface Alert {
  id: string;
  bloodBankId: string;
  bloodBankName: string;
  bloodGroup: BloodGroup;
  message: string;
  urgency: 'normal' | 'urgent' | 'critical';
  createdAt: string;
  expiresAt: string;
  isActive: boolean;
}

export interface BloodEvent {
  id: string;
  bloodBankId: string;
  bloodBankName: string;
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  city: string;
  isActive: boolean;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userEmail: string;
  action: string;
  details: string;
  timestamp: string;
}

// Storage keys
const STORAGE_KEYS = {
  USERS: 'rapidblood_users',
  BLOOD_BANKS: 'rapidblood_blood_banks',
  INVENTORIES: 'rapidblood_inventories',
  DONOR_REQUESTS: 'rapidblood_donor_requests',
  BLOOD_REQUESTS: 'rapidblood_blood_requests',
  ALERTS: 'rapidblood_alerts',
  EVENTS: 'rapidblood_events',
  ACTIVITY_LOGS: 'rapidblood_activity_logs',
};

// Helper functions
const getFromStorage = <T>(key: string): T[] => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const saveToStorage = <T>(key: string, data: T[]): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Initialize with demo data if empty
export const initializeDemoData = () => {
  // Demo blood banks
  const bloodBanks = getFromStorage<BloodBank>(STORAGE_KEYS.BLOOD_BANKS);
  if (bloodBanks.length === 0) {
    const demoBloodBanks: BloodBank[] = [
      {
        id: 'bb-1',
        name: 'City Central Blood Bank',
        email: 'central@bloodbank.com',
        phone: '+1-555-0101',
        address: '123 Medical Center Drive',
        city: 'New York',
        state: 'NY',
        pincode: '10001',
        operatingHours: '8:00 AM - 8:00 PM',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-2',
        name: 'Regional Blood Center',
        email: 'regional@bloodbank.com',
        phone: '+1-555-0102',
        address: '456 Healthcare Blvd',
        city: 'Los Angeles',
        state: 'CA',
        pincode: '90001',
        operatingHours: '9:00 AM - 6:00 PM',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
    saveToStorage(STORAGE_KEYS.BLOOD_BANKS, demoBloodBanks);

    // Demo inventories
    const bloodGroups: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    const inventories: BloodInventory[] = [];
    
    demoBloodBanks.forEach(bb => {
      bloodGroups.forEach(bg => {
        const units = Math.floor(Math.random() * 20);
        inventories.push({
          id: `inv-${bb.id}-${bg}`,
          bloodBankId: bb.id,
          bloodGroup: bg,
          unitsAvailable: units,
          lastUpdated: new Date().toISOString(),
          status: units === 0 ? 'unavailable' : units < 5 ? 'low' : 'available',
        });
      });
    });
    saveToStorage(STORAGE_KEYS.INVENTORIES, inventories);
  }

  // Demo users
  const users = getFromStorage<StoredUser>(STORAGE_KEYS.USERS);
  if (users.length === 0) {
    const demoUsers: StoredUser[] = [
      {
        id: 'admin-1',
        email: 'admin@rapidblood.com',
        role: 'admin',
        name: 'System Admin',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'bb-staff-1',
        email: 'staff@bloodbank.com',
        role: 'bloodbank',
        name: 'Blood Bank Staff',
        bloodBankId: 'bb-1',
        createdAt: new Date().toISOString(),
      },
    ];
    saveToStorage(STORAGE_KEYS.USERS, demoUsers);
  }
};

// User operations
export const getUser = (email: string): StoredUser | undefined => {
  const users = getFromStorage<StoredUser>(STORAGE_KEYS.USERS);
  return users.find(u => u.email === email);
};

export const createUser = (user: Omit<StoredUser, 'id' | 'createdAt'>): StoredUser => {
  const users = getFromStorage<StoredUser>(STORAGE_KEYS.USERS);
  const newUser: StoredUser = {
    ...user,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveToStorage(STORAGE_KEYS.USERS, users);
  logActivity(newUser.id, newUser.email, 'USER_CREATED', `New user registered: ${user.email}`);
  return newUser;
};

export const updateUser = (id: string, updates: Partial<StoredUser>): StoredUser | null => {
  const users = getFromStorage<StoredUser>(STORAGE_KEYS.USERS);
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return null;
  
  users[index] = { ...users[index], ...updates };
  saveToStorage(STORAGE_KEYS.USERS, users);
  return users[index];
};

export const getAllUsers = (): StoredUser[] => {
  return getFromStorage<StoredUser>(STORAGE_KEYS.USERS);
};

export const updateUserRole = (userId: string, newRole: UserRole): boolean => {
  const users = getFromStorage<StoredUser>(STORAGE_KEYS.USERS);
  const index = users.findIndex(u => u.id === userId);
  if (index === -1) return false;
  
  users[index].role = newRole;
  saveToStorage(STORAGE_KEYS.USERS, users);
  logActivity(userId, users[index].email, 'ROLE_UPDATED', `Role changed to ${newRole}`);
  return true;
};

// Blood Bank operations
export const getAllBloodBanks = (): BloodBank[] => {
  return getFromStorage<BloodBank>(STORAGE_KEYS.BLOOD_BANKS);
};

export const getBloodBank = (id: string): BloodBank | undefined => {
  const bloodBanks = getFromStorage<BloodBank>(STORAGE_KEYS.BLOOD_BANKS);
  return bloodBanks.find(bb => bb.id === id);
};

export const createBloodBank = (bloodBank: Omit<BloodBank, 'id' | 'createdAt' | 'updatedAt'>): BloodBank => {
  const bloodBanks = getFromStorage<BloodBank>(STORAGE_KEYS.BLOOD_BANKS);
  const newBloodBank: BloodBank = {
    ...bloodBank,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  bloodBanks.push(newBloodBank);
  saveToStorage(STORAGE_KEYS.BLOOD_BANKS, bloodBanks);
  
  // Initialize inventory for new blood bank
  const bloodGroups: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const inventories = getFromStorage<BloodInventory>(STORAGE_KEYS.INVENTORIES);
  bloodGroups.forEach(bg => {
    inventories.push({
      id: `inv-${newBloodBank.id}-${bg}`,
      bloodBankId: newBloodBank.id,
      bloodGroup: bg,
      unitsAvailable: 0,
      lastUpdated: new Date().toISOString(),
      status: 'unavailable',
    });
  });
  saveToStorage(STORAGE_KEYS.INVENTORIES, inventories);
  
  return newBloodBank;
};

export const updateBloodBank = (id: string, updates: Partial<BloodBank>): BloodBank | null => {
  const bloodBanks = getFromStorage<BloodBank>(STORAGE_KEYS.BLOOD_BANKS);
  const index = bloodBanks.findIndex(bb => bb.id === id);
  if (index === -1) return null;
  
  bloodBanks[index] = { 
    ...bloodBanks[index], 
    ...updates, 
    updatedAt: new Date().toISOString() 
  };
  saveToStorage(STORAGE_KEYS.BLOOD_BANKS, bloodBanks);
  return bloodBanks[index];
};

export const deleteBloodBank = (id: string): boolean => {
  const bloodBanks = getFromStorage<BloodBank>(STORAGE_KEYS.BLOOD_BANKS);
  const filtered = bloodBanks.filter(bb => bb.id !== id);
  if (filtered.length === bloodBanks.length) return false;
  
  saveToStorage(STORAGE_KEYS.BLOOD_BANKS, filtered);
  
  // Also remove associated inventories
  const inventories = getFromStorage<BloodInventory>(STORAGE_KEYS.INVENTORIES);
  saveToStorage(STORAGE_KEYS.INVENTORIES, inventories.filter(inv => inv.bloodBankId !== id));
  
  return true;
};

// Inventory operations
export const getInventoryByBloodBank = (bloodBankId: string): BloodInventory[] => {
  const inventories = getFromStorage<BloodInventory>(STORAGE_KEYS.INVENTORIES);
  return inventories.filter(inv => inv.bloodBankId === bloodBankId);
};

export const updateInventory = (id: string, unitsAvailable: number): BloodInventory | null => {
  const inventories = getFromStorage<BloodInventory>(STORAGE_KEYS.INVENTORIES);
  const index = inventories.findIndex(inv => inv.id === id);
  if (index === -1) return null;
  
  inventories[index] = {
    ...inventories[index],
    unitsAvailable,
    lastUpdated: new Date().toISOString(),
    status: unitsAvailable === 0 ? 'unavailable' : unitsAvailable < 5 ? 'low' : 'available',
  };
  saveToStorage(STORAGE_KEYS.INVENTORIES, inventories);
  return inventories[index];
};

export const searchBloodAvailability = (bloodGroup?: BloodGroup, city?: string): (BloodInventory & { bloodBank: BloodBank })[] => {
  const inventories = getFromStorage<BloodInventory>(STORAGE_KEYS.INVENTORIES);
  const bloodBanks = getFromStorage<BloodBank>(STORAGE_KEYS.BLOOD_BANKS);
  
  return inventories
    .filter(inv => {
      if (bloodGroup && inv.bloodGroup !== bloodGroup) return false;
      if (inv.unitsAvailable === 0) return false;
      
      const bb = bloodBanks.find(b => b.id === inv.bloodBankId);
      if (!bb || !bb.isActive) return false;
      if (city && !bb.city.toLowerCase().includes(city.toLowerCase())) return false;
      
      return true;
    })
    .map(inv => ({
      ...inv,
      bloodBank: bloodBanks.find(b => b.id === inv.bloodBankId)!,
    }))
    .sort((a, b) => b.unitsAvailable - a.unitsAvailable);
};

// Donor Request operations
export const getDonorRequests = (bloodBankId?: string): DonorRequest[] => {
  const requests = getFromStorage<DonorRequest>(STORAGE_KEYS.DONOR_REQUESTS);
  if (bloodBankId) {
    return requests.filter(r => r.bloodBankId === bloodBankId);
  }
  return requests;
};

export const createDonorRequest = (request: Omit<DonorRequest, 'id' | 'createdAt' | 'updatedAt'>): DonorRequest => {
  const requests = getFromStorage<DonorRequest>(STORAGE_KEYS.DONOR_REQUESTS);
  const newRequest: DonorRequest = {
    ...request,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  requests.push(newRequest);
  saveToStorage(STORAGE_KEYS.DONOR_REQUESTS, requests);
  return newRequest;
};

export const updateDonorRequest = (id: string, status: 'approved' | 'rejected'): DonorRequest | null => {
  const requests = getFromStorage<DonorRequest>(STORAGE_KEYS.DONOR_REQUESTS);
  const index = requests.findIndex(r => r.id === id);
  if (index === -1) return null;
  
  requests[index] = {
    ...requests[index],
    status,
    updatedAt: new Date().toISOString(),
  };
  saveToStorage(STORAGE_KEYS.DONOR_REQUESTS, requests);
  
  // If approved, update user role to donor
  if (status === 'approved') {
    const users = getFromStorage<StoredUser>(STORAGE_KEYS.USERS);
    const userIndex = users.findIndex(u => u.id === requests[index].donorId);
    if (userIndex !== -1) {
      users[userIndex].role = 'donor';
      saveToStorage(STORAGE_KEYS.USERS, users);
    }
  }
  
  return requests[index];
};

// Blood Request operations
export const getBloodRequests = (): BloodRequest[] => {
  return getFromStorage<BloodRequest>(STORAGE_KEYS.BLOOD_REQUESTS);
};

export const createBloodRequest = (request: Omit<BloodRequest, 'id' | 'createdAt' | 'respondedDonors'>): BloodRequest => {
  const requests = getFromStorage<BloodRequest>(STORAGE_KEYS.BLOOD_REQUESTS);
  const newRequest: BloodRequest = {
    ...request,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
    respondedDonors: [],
  };
  requests.push(newRequest);
  saveToStorage(STORAGE_KEYS.BLOOD_REQUESTS, requests);
  return newRequest;
};

export const respondToBloodRequest = (requestId: string, donorId: string): boolean => {
  const requests = getFromStorage<BloodRequest>(STORAGE_KEYS.BLOOD_REQUESTS);
  const index = requests.findIndex(r => r.id === requestId);
  if (index === -1) return false;
  
  if (!requests[index].respondedDonors.includes(donorId)) {
    requests[index].respondedDonors.push(donorId);
    saveToStorage(STORAGE_KEYS.BLOOD_REQUESTS, requests);
  }
  return true;
};

// Alert operations
export const getAlerts = (activeOnly = true): Alert[] => {
  const alerts = getFromStorage<Alert>(STORAGE_KEYS.ALERTS);
  if (activeOnly) {
    const now = new Date().toISOString();
    return alerts.filter(a => a.isActive && a.expiresAt > now);
  }
  return alerts;
};

export const createAlert = (alert: Omit<Alert, 'id' | 'createdAt'>): Alert => {
  const alerts = getFromStorage<Alert>(STORAGE_KEYS.ALERTS);
  const newAlert: Alert = {
    ...alert,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
  };
  alerts.push(newAlert);
  saveToStorage(STORAGE_KEYS.ALERTS, alerts);
  return newAlert;
};

export const deactivateAlert = (id: string): boolean => {
  const alerts = getFromStorage<Alert>(STORAGE_KEYS.ALERTS);
  const index = alerts.findIndex(a => a.id === id);
  if (index === -1) return false;
  
  alerts[index].isActive = false;
  saveToStorage(STORAGE_KEYS.ALERTS, alerts);
  return true;
};

// Event operations
export const getEvents = (bloodBankId?: string): BloodEvent[] => {
  const events = getFromStorage<BloodEvent>(STORAGE_KEYS.EVENTS);
  if (bloodBankId) {
    return events.filter(e => e.bloodBankId === bloodBankId);
  }
  return events.filter(e => e.isActive);
};

export const createEvent = (event: Omit<BloodEvent, 'id' | 'createdAt'>): BloodEvent => {
  const events = getFromStorage<BloodEvent>(STORAGE_KEYS.EVENTS);
  const newEvent: BloodEvent = {
    ...event,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
  };
  events.push(newEvent);
  saveToStorage(STORAGE_KEYS.EVENTS, events);
  return newEvent;
};

export const updateEvent = (id: string, updates: Partial<BloodEvent>): BloodEvent | null => {
  const events = getFromStorage<BloodEvent>(STORAGE_KEYS.EVENTS);
  const index = events.findIndex(e => e.id === id);
  if (index === -1) return null;
  
  events[index] = { ...events[index], ...updates };
  saveToStorage(STORAGE_KEYS.EVENTS, events);
  return events[index];
};

// Activity Log operations
export const logActivity = (userId: string, userEmail: string, action: string, details: string): void => {
  const logs = getFromStorage<ActivityLog>(STORAGE_KEYS.ACTIVITY_LOGS);
  logs.push({
    id: uuidv4(),
    userId,
    userEmail,
    action,
    details,
    timestamp: new Date().toISOString(),
  });
  // Keep only last 1000 logs
  if (logs.length > 1000) {
    logs.splice(0, logs.length - 1000);
  }
  saveToStorage(STORAGE_KEYS.ACTIVITY_LOGS, logs);
};

export const getActivityLogs = (limit = 100): ActivityLog[] => {
  const logs = getFromStorage<ActivityLog>(STORAGE_KEYS.ACTIVITY_LOGS);
  return logs.slice(-limit).reverse();
};

// Statistics
export const getStatistics = () => {
  const users = getFromStorage<StoredUser>(STORAGE_KEYS.USERS);
  const bloodBanks = getFromStorage<BloodBank>(STORAGE_KEYS.BLOOD_BANKS);
  const inventories = getFromStorage<BloodInventory>(STORAGE_KEYS.INVENTORIES);
  const requests = getFromStorage<BloodRequest>(STORAGE_KEYS.BLOOD_REQUESTS);
  
  return {
    totalUsers: users.length,
    totalDonors: users.filter(u => u.role === 'donor').length,
    totalSeekers: users.filter(u => u.role === 'seeker').length,
    totalBloodBanks: bloodBanks.length,
    activeBloodBanks: bloodBanks.filter(bb => bb.isActive).length,
    totalUnitsAvailable: inventories.reduce((sum, inv) => sum + inv.unitsAvailable, 0),
    openRequests: requests.filter(r => r.status === 'open').length,
    fulfilledRequests: requests.filter(r => r.status === 'fulfilled').length,
  };
};

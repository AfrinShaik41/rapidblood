// Data storage utilities and types for the application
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
  bloodBankId?: string;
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

// Andhra Pradesh Cities for dummy data
const AP_CITIES = [
  { city: 'Visakhapatnam', pincode: '530001', lat: 17.6868, lng: 83.2185 },
  { city: 'Vijayawada', pincode: '520001', lat: 16.5062, lng: 80.6480 },
  { city: 'Guntur', pincode: '522001', lat: 16.3067, lng: 80.4365 },
  { city: 'Nellore', pincode: '524001', lat: 14.4426, lng: 79.9865 },
  { city: 'Kurnool', pincode: '518001', lat: 15.8281, lng: 78.0373 },
  { city: 'Rajahmundry', pincode: '533101', lat: 17.0005, lng: 81.8040 },
  { city: 'Tirupati', pincode: '517501', lat: 13.6288, lng: 79.4192 },
  { city: 'Kakinada', pincode: '533001', lat: 16.9891, lng: 82.2475 },
  { city: 'Kadapa', pincode: '516001', lat: 14.4674, lng: 78.8241 },
  { city: 'Anantapur', pincode: '515001', lat: 14.6819, lng: 77.6006 },
  { city: 'Eluru', pincode: '534001', lat: 16.7107, lng: 81.0952 },
  { city: 'Ongole', pincode: '523001', lat: 15.5057, lng: 80.0499 },
  { city: 'Machilipatnam', pincode: '521001', lat: 16.1875, lng: 81.1389 },
  { city: 'Tenali', pincode: '522201', lat: 16.2379, lng: 80.6400 },
  { city: 'Proddatur', pincode: '516360', lat: 14.7502, lng: 78.5482 },
  { city: 'Chittoor', pincode: '517001', lat: 13.2172, lng: 79.1003 },
  { city: 'Hindupur', pincode: '515201', lat: 13.8299, lng: 77.4910 },
  { city: 'Srikakulam', pincode: '532001', lat: 18.2949, lng: 83.8938 },
  { city: 'Bhimavaram', pincode: '534201', lat: 16.5449, lng: 81.5212 },
  { city: 'Vizianagaram', pincode: '535001', lat: 18.1066, lng: 83.3956 },
];

// Initialize with comprehensive demo data
export const initializeDemoData = () => {
  const bloodBanks = getFromStorage<BloodBank>(STORAGE_KEYS.BLOOD_BANKS);
  
  if (bloodBanks.length === 0) {
    // Create 20 blood banks across Andhra Pradesh
    const demoBloodBanks: BloodBank[] = [
      {
        id: 'bb-1',
        name: 'Visakha Government Blood Bank',
        email: 'vgbb@apbloodbank.gov.in',
        phone: '+91-891-2564789',
        address: 'King George Hospital Campus, Maharanipeta',
        city: 'Visakhapatnam',
        state: 'Andhra Pradesh',
        pincode: '530002',
        latitude: 17.6868,
        longitude: 83.2185,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-2',
        name: 'Apollo Blood Bank Vijayawada',
        email: 'blood@apollovijayawada.com',
        phone: '+91-866-2499999',
        address: 'Chalasani Nagar, Near Kanaka Durga Temple',
        city: 'Vijayawada',
        state: 'Andhra Pradesh',
        pincode: '520010',
        latitude: 16.5062,
        longitude: 80.6480,
        operatingHours: '8:00 AM - 10:00 PM',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-3',
        name: 'Guntur Medical College Blood Bank',
        email: 'gmcbb@aphealth.gov.in',
        phone: '+91-863-2223456',
        address: 'Kanna Vari Thota, GMC Campus',
        city: 'Guntur',
        state: 'Andhra Pradesh',
        pincode: '522004',
        latitude: 16.3067,
        longitude: 80.4365,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-4',
        name: 'Nellore District Blood Bank',
        email: 'ndbb@aphealth.gov.in',
        phone: '+91-861-2312890',
        address: 'GGH Campus, Muthukur Road',
        city: 'Nellore',
        state: 'Andhra Pradesh',
        pincode: '524004',
        latitude: 14.4426,
        longitude: 79.9865,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-5',
        name: 'Sri Venkateswara Blood Bank',
        email: 'svbb@tirupati.org',
        phone: '+91-877-2264567',
        address: 'SVIMS Campus, Alipiri Road',
        city: 'Tirupati',
        state: 'Andhra Pradesh',
        pincode: '517507',
        latitude: 13.6288,
        longitude: 79.4192,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-6',
        name: 'Kurnool Government Blood Bank',
        email: 'kgbb@aphealth.gov.in',
        phone: '+91-8518-220456',
        address: 'Government General Hospital, Budhawarpet',
        city: 'Kurnool',
        state: 'Andhra Pradesh',
        pincode: '518002',
        latitude: 15.8281,
        longitude: 78.0373,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-7',
        name: 'Rajahmundry Red Cross Blood Bank',
        email: 'rcbb@rajahmundry.org',
        phone: '+91-883-2468123',
        address: 'Red Cross Building, Main Road',
        city: 'Rajahmundry',
        state: 'Andhra Pradesh',
        pincode: '533103',
        latitude: 17.0005,
        longitude: 81.8040,
        operatingHours: '8:00 AM - 8:00 PM',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-8',
        name: 'Kakinada Government Hospital Blood Bank',
        email: 'kghbb@aphealth.gov.in',
        phone: '+91-884-2364789',
        address: 'GGH Campus, Jagannaickpur',
        city: 'Kakinada',
        state: 'Andhra Pradesh',
        pincode: '533002',
        latitude: 16.9891,
        longitude: 82.2475,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-9',
        name: 'Kadapa District Blood Bank',
        email: 'kdbb@aphealth.gov.in',
        phone: '+91-8562-245678',
        address: 'RIMS Campus, Kadapa',
        city: 'Kadapa',
        state: 'Andhra Pradesh',
        pincode: '516003',
        latitude: 14.4674,
        longitude: 78.8241,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-10',
        name: 'Anantapur Government Blood Bank',
        email: 'agbb@aphealth.gov.in',
        phone: '+91-8554-267890',
        address: 'Government General Hospital, Clock Tower',
        city: 'Anantapur',
        state: 'Andhra Pradesh',
        pincode: '515004',
        latitude: 14.6819,
        longitude: 77.6006,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-11',
        name: 'Eluru District Hospital Blood Bank',
        email: 'edhbb@aphealth.gov.in',
        phone: '+91-8812-234567',
        address: 'GGH Campus, Power Pet',
        city: 'Eluru',
        state: 'Andhra Pradesh',
        pincode: '534002',
        latitude: 16.7107,
        longitude: 81.0952,
        operatingHours: '8:00 AM - 8:00 PM',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-12',
        name: 'Ongole Area Hospital Blood Bank',
        email: 'oahbb@aphealth.gov.in',
        phone: '+91-8592-278901',
        address: 'Government Area Hospital, Kurnool Road',
        city: 'Ongole',
        state: 'Andhra Pradesh',
        pincode: '523002',
        latitude: 15.5057,
        longitude: 80.0499,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-13',
        name: 'Lions Blood Bank Machilipatnam',
        email: 'lions@machilipatnam.org',
        phone: '+91-8672-226789',
        address: 'Lions Club Building, Main Bazaar',
        city: 'Machilipatnam',
        state: 'Andhra Pradesh',
        pincode: '521002',
        latitude: 16.1875,
        longitude: 81.1389,
        operatingHours: '9:00 AM - 6:00 PM',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-14',
        name: 'NRI Hospital Blood Bank',
        email: 'nribb@nrihospital.com',
        phone: '+91-866-2478910',
        address: 'NRI Hospital, Chinakakani',
        city: 'Tenali',
        state: 'Andhra Pradesh',
        pincode: '522201',
        latitude: 16.2379,
        longitude: 80.6400,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-15',
        name: 'Proddatur Government Blood Bank',
        email: 'pgbb@aphealth.gov.in',
        phone: '+91-8564-245678',
        address: 'Area Hospital Campus',
        city: 'Proddatur',
        state: 'Andhra Pradesh',
        pincode: '516361',
        latitude: 14.7502,
        longitude: 78.5482,
        operatingHours: '8:00 AM - 6:00 PM',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-16',
        name: 'Chittoor District Blood Bank',
        email: 'cdbb@aphealth.gov.in',
        phone: '+91-8572-245678',
        address: 'GGH Campus, Thotapalyam',
        city: 'Chittoor',
        state: 'Andhra Pradesh',
        pincode: '517002',
        latitude: 13.2172,
        longitude: 79.1003,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-17',
        name: 'Hindupur Lions Blood Bank',
        email: 'hlbb@hindupur.org',
        phone: '+91-8556-242345',
        address: 'Lions Club, Gandhi Chowk',
        city: 'Hindupur',
        state: 'Andhra Pradesh',
        pincode: '515201',
        latitude: 13.8299,
        longitude: 77.4910,
        operatingHours: '9:00 AM - 5:00 PM',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-18',
        name: 'Srikakulam Government Blood Bank',
        email: 'sgbb@aphealth.gov.in',
        phone: '+91-8942-267890',
        address: 'RIMS Campus, Balaga',
        city: 'Srikakulam',
        state: 'Andhra Pradesh',
        pincode: '532001',
        latitude: 18.2949,
        longitude: 83.8938,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-19',
        name: 'Bhimavaram Area Hospital Blood Bank',
        email: 'bahbb@aphealth.gov.in',
        phone: '+91-8816-234567',
        address: 'Area Hospital, Bhimavaram',
        city: 'Bhimavaram',
        state: 'Andhra Pradesh',
        pincode: '534202',
        latitude: 16.5449,
        longitude: 81.5212,
        operatingHours: '8:00 AM - 8:00 PM',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'bb-20',
        name: 'Vizianagaram District Blood Bank',
        email: 'vdbb@aphealth.gov.in',
        phone: '+91-8922-256789',
        address: 'District Hospital Campus',
        city: 'Vizianagaram',
        state: 'Andhra Pradesh',
        pincode: '535002',
        latitude: 18.1066,
        longitude: 83.3956,
        operatingHours: '24 Hours',
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
    saveToStorage(STORAGE_KEYS.BLOOD_BANKS, demoBloodBanks);

    // Generate inventories for all blood banks
    const bloodGroups: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    const inventories: BloodInventory[] = [];
    
    demoBloodBanks.forEach(bb => {
      bloodGroups.forEach(bg => {
        const units = Math.floor(Math.random() * 25) + 1;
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

    // Create demo events
    const demoEvents: BloodEvent[] = [
      {
        id: 'evt-1',
        bloodBankId: 'bb-1',
        bloodBankName: 'Visakha Government Blood Bank',
        title: 'Mega Blood Donation Camp',
        description: 'Join us for our annual mega blood donation camp. Free health checkup for all donors!',
        date: '2026-01-15',
        startTime: '09:00',
        endTime: '17:00',
        venue: 'Andhra University Grounds',
        city: 'Visakhapatnam',
        isActive: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'evt-2',
        bloodBankId: 'bb-2',
        bloodBankName: 'Apollo Blood Bank Vijayawada',
        title: 'Corporate Blood Donation Drive',
        description: 'Special blood donation drive for IT professionals. Refreshments provided.',
        date: '2026-01-20',
        startTime: '10:00',
        endTime: '16:00',
        venue: 'Tech Park, Auto Nagar',
        city: 'Vijayawada',
        isActive: true,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'evt-3',
        bloodBankId: 'bb-5',
        bloodBankName: 'Sri Venkateswara Blood Bank',
        title: 'Temple Town Blood Camp',
        description: 'Donate blood and receive blessings. All donors get TTD laddu prasadam.',
        date: '2026-01-25',
        startTime: '06:00',
        endTime: '18:00',
        venue: 'Padmavathi Gardens',
        city: 'Tirupati',
        isActive: true,
        createdAt: new Date().toISOString(),
      },
    ];
    saveToStorage(STORAGE_KEYS.EVENTS, demoEvents);

    // Create demo alerts
    const demoAlerts: Alert[] = [
      {
        id: 'alert-1',
        bloodBankId: 'bb-1',
        bloodBankName: 'Visakha Government Blood Bank',
        bloodGroup: 'O-',
        message: 'Urgent requirement of O- blood for accident victim. Please donate if eligible.',
        urgency: 'critical',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        isActive: true,
      },
      {
        id: 'alert-2',
        bloodBankId: 'bb-3',
        bloodBankName: 'Guntur Medical College Blood Bank',
        bloodGroup: 'AB+',
        message: 'AB+ blood needed for surgery patient. Contact blood bank immediately.',
        urgency: 'urgent',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
        isActive: true,
      },
      {
        id: 'alert-3',
        bloodBankId: 'bb-5',
        bloodBankName: 'Sri Venkateswara Blood Bank',
        bloodGroup: 'B-',
        message: 'B- blood shortage. Regular donors please visit.',
        urgency: 'normal',
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString(),
        isActive: true,
      },
    ];
    saveToStorage(STORAGE_KEYS.ALERTS, demoAlerts);
  }

  // Demo users with complete data
  const users = getFromStorage<StoredUser>(STORAGE_KEYS.USERS);
  if (users.length === 0) {
    const demoUsers: StoredUser[] = [
      // Admin
      {
        id: 'admin-1',
        email: 'admin@rapidblood.com',
        role: 'admin',
        name: 'Dr. Ramesh Kumar',
        phone: '+91-9876543210',
        createdAt: new Date().toISOString(),
      },
      // Blood Bank Staff (multiple)
      {
        id: 'bb-staff-1',
        email: 'staff@bloodbank.com',
        role: 'bloodbank',
        name: 'Lakshmi Devi',
        phone: '+91-9876543211',
        bloodBankId: 'bb-1',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'bb-staff-2',
        email: 'apollo.staff@bloodbank.com',
        role: 'bloodbank',
        name: 'Suresh Reddy',
        phone: '+91-9876543212',
        bloodBankId: 'bb-2',
        createdAt: new Date().toISOString(),
      },
      // Seekers (20 users)
      {
        id: 'seeker-1',
        email: 'seeker@rapidblood.com',
        role: 'seeker',
        name: 'Venkata Rao',
        phone: '+91-9876543220',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'seeker-2',
        email: 'priya.sharma@gmail.com',
        role: 'seeker',
        name: 'Priya Sharma',
        phone: '+91-9876543221',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'seeker-3',
        email: 'ravi.krishna@yahoo.com',
        role: 'seeker',
        name: 'Ravi Krishna',
        phone: '+91-9876543222',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'seeker-4',
        email: 'anitha.reddy@outlook.com',
        role: 'seeker',
        name: 'Anitha Reddy',
        phone: '+91-9876543223',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'seeker-5',
        email: 'srinivas.m@gmail.com',
        role: 'seeker',
        name: 'Srinivas Murthy',
        phone: '+91-9876543224',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'seeker-6',
        email: 'padma.lakshmi@gmail.com',
        role: 'seeker',
        name: 'Padma Lakshmi',
        phone: '+91-9876543225',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'seeker-7',
        email: 'naresh.babu@yahoo.com',
        role: 'seeker',
        name: 'Naresh Babu',
        phone: '+91-9876543226',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'seeker-8',
        email: 'sunitha.devi@gmail.com',
        role: 'seeker',
        name: 'Sunitha Devi',
        phone: '+91-9876543227',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'seeker-9',
        email: 'mahesh.kumar@outlook.com',
        role: 'seeker',
        name: 'Mahesh Kumar',
        phone: '+91-9876543228',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'seeker-10',
        email: 'kavitha.rao@gmail.com',
        role: 'seeker',
        name: 'Kavitha Rao',
        phone: '+91-9876543229',
        createdAt: new Date().toISOString(),
      },
      // Donors (10 users)
      {
        id: 'donor-1',
        email: 'donor@rapidblood.com',
        role: 'donor',
        name: 'Rajesh Naidu',
        phone: '+91-9876543230',
        createdAt: new Date().toISOString(),
        donorProfile: {
          bloodGroup: 'O+',
          dateOfBirth: '1990-05-15',
          lastDonation: '2025-10-15',
          isAvailable: true,
          eligibleToDonateSince: '2026-01-15',
          donations: [
            { id: 'd1', date: '2025-10-15', bloodBankId: 'bb-1', bloodBankName: 'Visakha Government Blood Bank', units: 1 },
            { id: 'd2', date: '2025-07-10', bloodBankId: 'bb-1', bloodBankName: 'Visakha Government Blood Bank', units: 1 },
          ],
        },
      },
      {
        id: 'donor-2',
        email: 'suresh.donor@gmail.com',
        role: 'donor',
        name: 'Suresh Varma',
        phone: '+91-9876543231',
        createdAt: new Date().toISOString(),
        donorProfile: {
          bloodGroup: 'A+',
          dateOfBirth: '1988-08-20',
          lastDonation: '2025-11-01',
          isAvailable: true,
          eligibleToDonateSince: '2026-02-01',
          donations: [
            { id: 'd3', date: '2025-11-01', bloodBankId: 'bb-2', bloodBankName: 'Apollo Blood Bank Vijayawada', units: 1 },
          ],
        },
      },
      {
        id: 'donor-3',
        email: 'krishna.donor@yahoo.com',
        role: 'donor',
        name: 'Krishna Prasad',
        phone: '+91-9876543232',
        createdAt: new Date().toISOString(),
        donorProfile: {
          bloodGroup: 'B+',
          dateOfBirth: '1992-03-10',
          lastDonation: '2025-09-20',
          isAvailable: true,
          eligibleToDonateSince: '2025-12-20',
          donations: [
            { id: 'd4', date: '2025-09-20', bloodBankId: 'bb-3', bloodBankName: 'Guntur Medical College Blood Bank', units: 1 },
            { id: 'd5', date: '2025-06-15', bloodBankId: 'bb-3', bloodBankName: 'Guntur Medical College Blood Bank', units: 1 },
            { id: 'd6', date: '2025-03-10', bloodBankId: 'bb-3', bloodBankName: 'Guntur Medical College Blood Bank', units: 1 },
          ],
        },
      },
      {
        id: 'donor-4',
        email: 'lakshmi.donor@gmail.com',
        role: 'donor',
        name: 'Lakshmi Narasimha',
        phone: '+91-9876543233',
        createdAt: new Date().toISOString(),
        donorProfile: {
          bloodGroup: 'AB+',
          dateOfBirth: '1985-12-05',
          lastDonation: '2025-08-10',
          isAvailable: false,
          eligibleToDonateSince: '2025-11-10',
          donations: [
            { id: 'd7', date: '2025-08-10', bloodBankId: 'bb-4', bloodBankName: 'Nellore District Blood Bank', units: 1 },
          ],
        },
      },
      {
        id: 'donor-5',
        email: 'venkat.donor@outlook.com',
        role: 'donor',
        name: 'Venkat Ramana',
        phone: '+91-9876543234',
        createdAt: new Date().toISOString(),
        donorProfile: {
          bloodGroup: 'O-',
          dateOfBirth: '1995-07-25',
          lastDonation: '2025-12-01',
          isAvailable: true,
          eligibleToDonateSince: '2026-03-01',
          donations: [
            { id: 'd8', date: '2025-12-01', bloodBankId: 'bb-5', bloodBankName: 'Sri Venkateswara Blood Bank', units: 1 },
          ],
        },
      },
      {
        id: 'donor-6',
        email: 'ramya.donor@gmail.com',
        role: 'donor',
        name: 'Ramya Sri',
        phone: '+91-9876543235',
        createdAt: new Date().toISOString(),
        donorProfile: {
          bloodGroup: 'A-',
          dateOfBirth: '1993-01-18',
          isAvailable: true,
          donations: [],
        },
      },
      {
        id: 'donor-7',
        email: 'bhanu.donor@yahoo.com',
        role: 'donor',
        name: 'Bhanu Prakash',
        phone: '+91-9876543236',
        createdAt: new Date().toISOString(),
        donorProfile: {
          bloodGroup: 'B-',
          dateOfBirth: '1987-09-30',
          lastDonation: '2025-11-15',
          isAvailable: true,
          eligibleToDonateSince: '2026-02-15',
          donations: [
            { id: 'd9', date: '2025-11-15', bloodBankId: 'bb-6', bloodBankName: 'Kurnool Government Blood Bank', units: 1 },
          ],
        },
      },
      {
        id: 'donor-8',
        email: 'swathi.donor@gmail.com',
        role: 'donor',
        name: 'Swathi Naidu',
        phone: '+91-9876543237',
        createdAt: new Date().toISOString(),
        donorProfile: {
          bloodGroup: 'AB-',
          dateOfBirth: '1991-04-22',
          isAvailable: true,
          donations: [],
        },
      },
      {
        id: 'donor-9',
        email: 'anil.donor@outlook.com',
        role: 'donor',
        name: 'Anil Kumar',
        phone: '+91-9876543238',
        createdAt: new Date().toISOString(),
        donorProfile: {
          bloodGroup: 'O+',
          dateOfBirth: '1989-11-12',
          lastDonation: '2025-10-25',
          isAvailable: true,
          eligibleToDonateSince: '2026-01-25',
          donations: [
            { id: 'd10', date: '2025-10-25', bloodBankId: 'bb-7', bloodBankName: 'Rajahmundry Red Cross Blood Bank', units: 1 },
            { id: 'd11', date: '2025-07-20', bloodBankId: 'bb-7', bloodBankName: 'Rajahmundry Red Cross Blood Bank', units: 1 },
          ],
        },
      },
      {
        id: 'donor-10',
        email: 'deepa.donor@gmail.com',
        role: 'donor',
        name: 'Deepa Lakshmi',
        phone: '+91-9876543239',
        createdAt: new Date().toISOString(),
        donorProfile: {
          bloodGroup: 'A+',
          dateOfBirth: '1994-06-08',
          lastDonation: '2025-09-05',
          isAvailable: false,
          eligibleToDonateSince: '2025-12-05',
          donations: [
            { id: 'd12', date: '2025-09-05', bloodBankId: 'bb-8', bloodBankName: 'Kakinada Government Hospital Blood Bank', units: 1 },
          ],
        },
      },
    ];
    saveToStorage(STORAGE_KEYS.USERS, demoUsers);

    // Create blood requests
    const bloodRequests: BloodRequest[] = [
      {
        id: 'req-1',
        seekerId: 'seeker-1',
        seekerName: 'Venkata Rao',
        seekerPhone: '+91-9876543220',
        bloodGroup: 'O+',
        unitsNeeded: 2,
        urgency: 'urgent',
        hospitalName: 'King George Hospital',
        city: 'Visakhapatnam',
        status: 'open',
        createdAt: new Date().toISOString(),
        respondedDonors: ['donor-1'],
      },
      {
        id: 'req-2',
        seekerId: 'seeker-2',
        seekerName: 'Priya Sharma',
        seekerPhone: '+91-9876543221',
        bloodGroup: 'A+',
        unitsNeeded: 1,
        urgency: 'normal',
        hospitalName: 'Apollo Hospital',
        city: 'Vijayawada',
        status: 'open',
        createdAt: new Date().toISOString(),
        respondedDonors: [],
      },
      {
        id: 'req-3',
        seekerId: 'seeker-3',
        seekerName: 'Ravi Krishna',
        seekerPhone: '+91-9876543222',
        bloodGroup: 'B-',
        unitsNeeded: 3,
        urgency: 'critical',
        hospitalName: 'SVIMS Hospital',
        city: 'Tirupati',
        status: 'open',
        createdAt: new Date().toISOString(),
        respondedDonors: ['donor-7'],
      },
    ];
    saveToStorage(STORAGE_KEYS.BLOOD_REQUESTS, bloodRequests);

    // Create activity logs
    const activityLogs: ActivityLog[] = [
      {
        id: 'log-1',
        userId: 'admin-1',
        userEmail: 'admin@rapidblood.com',
        action: 'SYSTEM_INIT',
        details: 'System initialized with demo data',
        timestamp: new Date().toISOString(),
      },
      {
        id: 'log-2',
        userId: 'bb-staff-1',
        userEmail: 'staff@bloodbank.com',
        action: 'INVENTORY_UPDATE',
        details: 'Updated O+ blood inventory to 15 units',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: 'log-3',
        userId: 'donor-1',
        userEmail: 'donor@rapidblood.com',
        action: 'DONATION_COMPLETED',
        details: 'Donated 1 unit of O+ blood',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
      },
    ];
    saveToStorage(STORAGE_KEYS.ACTIVITY_LOGS, activityLogs);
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
  
  const inventories = getFromStorage<BloodInventory>(STORAGE_KEYS.INVENTORIES);
  saveToStorage(STORAGE_KEYS.INVENTORIES, inventories.filter(inv => inv.bloodBankId !== id));
  
  return true;
};

// Inventory operations
export const getInventoryByBloodBank = (bloodBankId: string): BloodInventory[] => {
  const inventories = getFromStorage<BloodInventory>(STORAGE_KEYS.INVENTORIES);
  return inventories.filter(inv => inv.bloodBankId === bloodBankId);
};

export const getAllInventories = (): BloodInventory[] => {
  return getFromStorage<BloodInventory>(STORAGE_KEYS.INVENTORIES);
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

export const deleteEvent = (id: string): boolean => {
  const events = getFromStorage<BloodEvent>(STORAGE_KEYS.EVENTS);
  const filtered = events.filter(e => e.id !== id);
  if (filtered.length === events.length) return false;
  
  saveToStorage(STORAGE_KEYS.EVENTS, filtered);
  return true;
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
  saveToStorage(STORAGE_KEYS.ACTIVITY_LOGS, logs);
};

export const getActivityLogs = (): ActivityLog[] => {
  return getFromStorage<ActivityLog>(STORAGE_KEYS.ACTIVITY_LOGS).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
};

// Statistics
export const getStats = () => {
  const bloodBanks = getAllBloodBanks();
  const users = getAllUsers();
  const inventories = getAllInventories();
  const alerts = getAlerts();
  const events = getEvents();
  const requests = getBloodRequests();

  const totalUnits = inventories.reduce((sum, inv) => sum + inv.unitsAvailable, 0);
  const lowStockCount = inventories.filter(inv => inv.status === 'low').length;
  const criticalAlerts = alerts.filter(a => a.urgency === 'critical').length;

  return {
    totalBloodBanks: bloodBanks.filter(bb => bb.isActive).length,
    totalDonors: users.filter(u => u.role === 'donor').length,
    totalSeekers: users.filter(u => u.role === 'seeker').length,
    totalUnits,
    lowStockCount,
    criticalAlerts,
    activeEvents: events.length,
    openRequests: requests.filter(r => r.status === 'open').length,
  };
};

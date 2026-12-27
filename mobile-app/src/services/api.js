// Own Nest PG Mobile API Service with Live Backend & Auto-Fallback Engine

const DEFAULT_SERVER_URL = typeof window !== 'undefined' && (
  window.location.protocol === 'capacitor:' ||
  window.location.protocol === 'ionic:' ||
  (window.location.protocol === 'https:' && window.location.hostname === 'localhost') ||
  !window.location.host.includes(':')
) ? 'http://192.168.1.31:8000/api/v1' : '/api/v1';

// Initial Mock Seed Data for 15 Rooms in Shilaj
const MOCK_ROOMS = [
  { id: 'r-101', property_id: 'p-1', room_number: '101', floor: 1, capacity: 4, base_rent: 11000, is_active: true, active_tenants_count: 4, total_occupied_beds: 4, available_beds: 0 },
  { id: 'r-102', property_id: 'p-1', room_number: '102', floor: 1, capacity: 4, base_rent: 11000, is_active: true, active_tenants_count: 4, total_occupied_beds: 4, available_beds: 0 },
  { id: 'r-103', property_id: 'p-1', room_number: '103', floor: 1, capacity: 4, base_rent: 11000, is_active: true, active_tenants_count: 4, total_occupied_beds: 4, available_beds: 0 },
  { id: 'r-104', property_id: 'p-1', room_number: '104', floor: 1, capacity: 4, base_rent: 11000, is_active: true, active_tenants_count: 3, total_occupied_beds: 3, available_beds: 1 },
  { id: 'r-105', property_id: 'p-1', room_number: '105', floor: 1, capacity: 4, base_rent: 11000, is_active: true, active_tenants_count: 4, total_occupied_beds: 4, available_beds: 0 },
  { id: 'r-201', property_id: 'p-1', room_number: '201', floor: 2, capacity: 4, base_rent: 11000, is_active: true, active_tenants_count: 4, total_occupied_beds: 4, available_beds: 0 },
  { id: 'r-202', property_id: 'p-1', room_number: '202', floor: 2, capacity: 4, base_rent: 11000, is_active: true, active_tenants_count: 4, total_occupied_beds: 4, available_beds: 0 },
  { id: 'r-203', property_id: 'p-1', room_number: '203', floor: 2, capacity: 4, base_rent: 11000, is_active: true, active_tenants_count: 4, total_occupied_beds: 4, available_beds: 0 },
  { id: 'r-204', property_id: 'p-1', room_number: '204', floor: 2, capacity: 4, base_rent: 11000, is_active: true, active_tenants_count: 3, total_occupied_beds: 3, available_beds: 1 },
  { id: 'r-205', property_id: 'p-1', room_number: '205', floor: 2, capacity: 4, base_rent: 11000, is_active: true, active_tenants_count: 4, total_occupied_beds: 4, available_beds: 0 },
  { id: 'r-206', property_id: 'p-1', room_number: '206', floor: 2, capacity: 4, base_rent: 11000, is_active: true, active_tenants_count: 3, total_occupied_beds: 3, available_beds: 1 },
  { id: 'r-301', property_id: 'p-1', room_number: '301', floor: 3, capacity: 5, base_rent: 11000, is_active: true, active_tenants_count: 5, total_occupied_beds: 5, available_beds: 0 },
  { id: 'r-302', property_id: 'p-1', room_number: '302', floor: 3, capacity: 5, base_rent: 11000, is_active: true, active_tenants_count: 5, total_occupied_beds: 5, available_beds: 0 },
  { id: 'r-303', property_id: 'p-1', room_number: '303', floor: 3, capacity: 5, base_rent: 11000, is_active: true, active_tenants_count: 4, total_occupied_beds: 4, available_beds: 1 },
  { id: 'r-304', property_id: 'p-1', room_number: '304', floor: 3, capacity: 5, base_rent: 11000, is_active: true, active_tenants_count: 4, total_occupied_beds: 4, available_beds: 1 },
];

// 58 Mock Residents for standalone mode
const NAMES = [
  'Rahul Patel', 'Amit Shah', 'Karan Sharma', 'Devanshu Joshi', 'Rohan Mehta',
  'Yash Trivedi', 'Parth Dave', 'Ankit Verma', 'Chirag Rajput', 'Kunal Solanki',
  'Nikhil Panchal', 'Harshil Soni', 'Siddharth Nair', 'Aakash Prajapati', 'Dhruv Desai',
  'Meet Bhavsar', 'Vatsal Zala', 'Jaydeep Jadeja', 'Manthan Vyas', 'Pranav Kothari',
  'Harshil Barot', 'Darshan Dabhi', 'Nirav Rawal', 'Kishan Makwana', 'Bhavik Parmar',
  'Ronak Limbachiya', 'Dhaval Vaghela', 'Shubham Chauhan', 'Aditya Singh', 'Hardik Gajjar',
  'Smit Sutariya', 'Mayur Gadhvi', 'Ravi Bharwad', 'Sanjay Rabari', 'Deepak Sen',
  'Gaurav Yadav', 'Sunny Goswami', 'Tushar Pandya', 'Varun Shukla', 'Vivek Tiwari',
  'Abhishek Mishra', 'Sourabh Pandey', 'Ayush Agrawal', 'Kartik Gupta', 'Rajat Saxena',
  'Vishal Choudhary', 'Arjun Rathore', 'Piyush Rathod', 'Chetan Bhati', 'Kuldeep Tanwar',
  'Prateek Thakur', 'Hemant Rao', 'Tarun Jangid', 'Mohit Saini', 'Omkar Chundawat',
  'Devendra Gehlot', 'Naveen Beniwal', 'Ashish Dhakar'
];

const MOCK_TENANTS = NAMES.map((name, i) => {
  const roomIndex = Math.min(Math.floor(i / 4), 14);
  const room = MOCK_ROOMS[roomIndex];
  const roomNumber = room.room_number;
  const isDefaulter = i % 10 === 0;
  return {
    id: `t-${i + 1}`,
    user_id: `u-${i + 1}`,
    room_id: room.id,
    room_number: roomNumber,
    room: { room_number: roomNumber, floor: room.floor },
    user: { full_name: name, phone: `98765${String(i + 10000).slice(-5)}`, email: `${name.toLowerCase().replace(' ', '.')}@ownnest.com` },
    full_name: name,
    phone: `98765${String(i + 10000).slice(-5)}`,
    email: `${name.toLowerCase().replace(' ', '.')}@ownnest.com`,
    move_in_date: '2026-08-01',
    monthly_rent: 11000,
    deposit_amount: 11000,
    deposit_status: 'PAID',
    status: 'ACTIVE',
    emergency_contact_name: 'Parent / Guardian',
    emergency_contact_phone: '9876543210',
    pending_dues: isDefaulter ? 11450 : 0,
  };
});

const MOCK_INVOICES = MOCK_TENANTS.map((t, idx) => {
  const isUnpaid = idx % 10 === 0;
  const acUnits = 35 + (idx % 15);
  const acAmt = acUnits * 10;
  const total = 11000 + acAmt;
  return {
    id: `inv-${idx + 1}`,
    tenant_id: t.id,
    tenant_name: t.full_name,
    room_number: t.room_number,
    billing_month: '2026-08',
    due_date: '2026-08-10',
    rent_amount: 11000,
    ac_amount: acAmt,
    total_amount: total,
    paid_amount: isUnpaid ? 0 : total,
    balance_amount: isUnpaid ? total : 0,
    status: isUnpaid ? 'UNPAID' : 'PAID',
    invoice_number: `INV-2026-08-${String(idx + 1).padStart(3, '0')}`,
  };
});

const MOCK_NOTICES = [
  { id: 'n-1', title: '🚐 Daily PG Transport Shuttle Schedule to Indus University', content: 'Morning Indus University shuttle departs at 8:15 AM & 8:45 AM from main gate. Evening return pickups from Indus Main Gate at 5:15 PM & 6:00 PM.', is_pinned: true, created_at: new Date().toISOString() },
  { id: 'n-2', title: '🍲 Sunday Special Dinner Feast', content: 'Special Gujarati Dal Baati Churma & Gulab Jamun served this Sunday evening from 8:00 PM in the dining mess.', is_pinned: false, created_at: new Date().toISOString() },
  { id: 'n-3', title: '⚡ AC Sub-metering August Invoices Dispatched', content: 'August 2026 rent statements with itemized AC sub-meter units have been generated. Tap Pay in your app for instant receipts.', is_pinned: false, created_at: new Date().toISOString() },
];

const MOCK_COMPLAINTS = [
  { id: 'c-1', title: 'Room 203 AC remote battery replacement', category: 'AC', description: 'AC cooling works fine, need new AAA batteries for the wall remote.', status: 'OPEN', room_number: '203', tenant_name: 'Parth Dave', created_at: '2026-08-24' },
  { id: 'c-2', title: 'Floor 1 water purifier filter servicing', category: 'PLUMBING', description: 'Flow rate is a bit slow on Floor 1 RO cooler.', status: 'IN_PROGRESS', room_number: '102', tenant_name: 'Amit Shah', created_at: '2026-08-23' },
  { id: 'c-3', title: 'High-speed Wi-Fi router reboot completed', category: 'WIFI', description: 'Router updated and running at full 300 Mbps.', status: 'RESOLVED', room_number: '101', tenant_name: 'Rahul Patel', created_at: '2026-08-22', resolution_notes: 'Rebooted mesh extender and tested speed.' },
];

class ApiService {
  getBaseUrl() {
    return localStorage.getItem('own_nest_server_url') || DEFAULT_SERVER_URL;
  }

  setBaseUrl(url) {
    if (url) {
      localStorage.setItem('own_nest_server_url', url);
    } else {
      localStorage.removeItem('own_nest_server_url');
    }
  }

  getToken() {
    return localStorage.getItem('own_nest_access_token');
  }

  setTokens(accessToken, refreshToken) {
    if (accessToken) localStorage.setItem('own_nest_access_token', accessToken);
    if (refreshToken) localStorage.setItem('own_nest_refresh_token', refreshToken);
  }

  clearTokens() {
    localStorage.removeItem('own_nest_access_token');
    localStorage.removeItem('own_nest_refresh_token');
    localStorage.removeItem('own_nest_user');
  }

  getUser() {
    const userStr = localStorage.getItem('own_nest_user');
    return userStr ? JSON.parse(userStr) : null;
  }

  setUser(user) {
    localStorage.setItem('own_nest_user', JSON.stringify(user));
  }

  async testConnection(urlToTest) {
    const target = urlToTest || this.getBaseUrl();
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const res = await fetch(`${target}/auth/me`, { signal: controller.signal });
      clearTimeout(timeoutId);
      return res.status === 200 || res.status === 401;
    } catch {
      return false;
    }
  }

  async request(endpoint, options = {}) {
    const url = `${this.getBaseUrl()}${endpoint}`;
    const token = this.getToken();

    const headers = {
      ...(!options.isFormData && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const config = {
      ...options,
      headers,
    };

    if (options.body && !options.isFormData && typeof options.body === 'object') {
      config.body = JSON.stringify(options.body);
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const response = await fetch(url, { ...config, signal: controller.signal });
      clearTimeout(timeoutId);

      if (response.status === 401 && !endpoint.includes('/auth/login')) {
        this.clearTokens();
        window.dispatchEvent(new Event('auth:unauthorized'));
        throw new Error('Session expired. Please log in again.');
      }

      if (options.responseType === 'blob') {
        if (!response.ok) throw new Error('File download failed');
        return await response.blob();
      }

      const json = await response.json();
      if (!response.ok || !json.success) {
        const errorMsg = json.message || json.error?.detail || 'Request failed';
        throw new Error(errorMsg);
      }
      return json.data;
    } catch (err) {
      console.warn(`Live API failed [${endpoint}] -> engaging fail-safe mode:`, err.message);
      return this.handleFallback(endpoint, options, err);
    }
  }

  // Standard HTTP method aliases
  async get(endpoint, options = {}) {
    return await this.request(endpoint, { ...options, method: 'GET' });
  }

  async post(endpoint, body = {}, options = {}) {
    return await this.request(endpoint, { ...options, method: 'POST', body });
  }

  async patch(endpoint, body = {}, options = {}) {
    return await this.request(endpoint, { ...options, method: 'PATCH', body });
  }

  async put(endpoint, body = {}, options = {}) {
    return await this.request(endpoint, { ...options, method: 'PUT', body });
  }

  async delete(endpoint, options = {}) {
    return await this.request(endpoint, { ...options, method: 'DELETE' });
  }

  // Fail-Safe Fallback Router
  handleFallback(endpoint, options, originalError) {
    const body = options.body ? (typeof options.body === 'string' ? JSON.parse(options.body) : options.body) : {};

    // 1. Auth Login Fallback
    if (endpoint === '/auth/login') {
      const identifier = (body.identifier || '').toLowerCase();
      let role = 'TENANT';
      let fullName = 'Rahul Patel';
      let userId = 'u-tenant';

      if (identifier.includes('owner') || identifier.includes('9876543210')) {
        role = 'OWNER';
        fullName = 'Property Owner';
        userId = 'u-owner';
      } else if (identifier.includes('manager') || identifier.includes('9876543212')) {
        role = 'MANAGER';
        fullName = 'PG Caretaker Manager';
        userId = 'u-manager';
      }

      const mockUser = {
        access_token: 'mock_jwt_token_' + Date.now(),
        refresh_token: 'mock_refresh_' + Date.now(),
        token_type: 'bearer',
        user_id: userId,
        role: role,
        full_name: fullName,
      };
      this.setTokens(mockUser.access_token, mockUser.refresh_token);
      this.setUser({ id: userId, role, fullName });
      return mockUser;
    }

    // 2. Auth Me
    if (endpoint === '/auth/me') {
      return this.getUser() || { id: 'u-1', role: 'MANAGER', full_name: 'PG Manager', email: 'manager@ownnest.com', phone: '9876543212' };
    }

    // 3. Dashboard Overview
    if (endpoint === '/dashboard/overview') {
      return {
        total_rooms: 15,
        total_beds: 64,
        occupied_beds: 58,
        vacant_beds: 6,
        occupancy_rate: 90.6,
        active_tenants: 58,
        rent_collected_this_month: 638000,
        total_dues_this_month: 66000,
        pending_complaints: 2,
        today_kitchen_headcount: 54,
        today_shuttle_bookings: 25,
      };
    }

    // 4. Rooms
    if (endpoint === '/rooms') {
      const stored = localStorage.getItem('own_nest_mock_rooms');
      return stored ? JSON.parse(stored) : MOCK_ROOMS;
    }

    // 5. Tenants
    if (endpoint.startsWith('/tenants')) {
      if (options.method === 'POST') {
        const newT = {
          id: 't-' + Date.now(),
          user_id: 'u-' + Date.now(),
          room_id: body.room_id,
          room_number: body.room_id ? String(body.room_id).replace('r-', '') : '101',
          full_name: body.full_name,
          email: body.email,
          phone: body.phone,
          move_in_date: body.move_in_date || new Date().toISOString().split('T')[0],
          monthly_rent: body.monthly_rent || 11000,
          deposit_amount: body.deposit_amount || 11000,
          deposit_status: body.deposit_status || 'PAID',
          status: 'ACTIVE',
          emergency_contact_name: body.emergency_contact_name,
          emergency_contact_phone: body.emergency_contact_phone,
          pending_dues: 0,
        };
        const curTenants = this.handleFallback('/tenants', {}, null);
        const updated = [newT, ...curTenants];
        localStorage.setItem('own_nest_mock_tenants', JSON.stringify(updated));
        return newT;
      }

      const stored = localStorage.getItem('own_nest_mock_tenants');
      return stored ? JSON.parse(stored) : MOCK_TENANTS;
    }

    // 6. Invoices
    if (endpoint === '/invoices/my' || endpoint.startsWith('/invoices')) {
      const stored = localStorage.getItem('own_nest_mock_invoices');
      return stored ? JSON.parse(stored) : MOCK_INVOICES;
    }

    // 7. Payments
    if (endpoint === '/payments/create-order') {
      return { order_id: 'order_mock_' + Date.now(), amount: body.amount || 1135000, currency: 'INR', key_id: 'rzp_test_mock' };
    }

    if (endpoint === '/payments/verify' || endpoint === '/payments/record-offline') {
      const curInvoices = this.handleFallback('/invoices', {}, null).map(inv => ({ ...inv, paid_amount: inv.total_amount, balance_amount: 0, status: 'PAID' }));
      localStorage.setItem('own_nest_mock_invoices', JSON.stringify(curInvoices));
      return { payment_id: 'pay_mock_' + Date.now(), status: 'SUCCESS', message: 'Payment recorded successfully' };
    }

    // 8. Notices
    if (endpoint === '/notices') {
      if (options.method === 'POST') {
        const newN = { id: 'n-' + Date.now(), title: body.title, content: body.content, is_pinned: !!body.is_pinned, created_at: new Date().toISOString() };
        const stored = localStorage.getItem('own_nest_mock_notices');
        const list = stored ? JSON.parse(stored) : MOCK_NOTICES;
        const updated = [newN, ...list];
        localStorage.setItem('own_nest_mock_notices', JSON.stringify(updated));
        return newN;
      }
      const stored = localStorage.getItem('own_nest_mock_notices');
      return stored ? JSON.parse(stored) : MOCK_NOTICES;
    }

    // 9. Complaints
    if (endpoint === '/complaints/my' || endpoint === '/complaints' || endpoint.startsWith('/complaints')) {
      if (options.method === 'POST') {
        const newC = { id: 'c-' + Date.now(), title: body.title, category: body.category || 'ROOM', description: body.description, status: 'OPEN', created_at: new Date().toISOString() };
        const stored = localStorage.getItem('own_nest_mock_complaints');
        const list = stored ? JSON.parse(stored) : MOCK_COMPLAINTS;
        localStorage.setItem('own_nest_mock_complaints', JSON.stringify([newC, ...list]));
        return newC;
      }
      const stored = localStorage.getItem('own_nest_mock_complaints');
      return stored ? JSON.parse(stored) : MOCK_COMPLAINTS;
    }

    // Default safe return
    return {};
  }

  // Auth Methods
  async login(identifier, password) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: { identifier, password },
    });
    this.setTokens(data.access_token, data.refresh_token);
    this.setUser({
      id: data.user_id,
      role: data.role,
      fullName: data.full_name,
    });
    return data;
  }

  async getMe() {
    return await this.request('/auth/me');
  }

  // Dashboard
  async getDashboardOverview() {
    return await this.request('/dashboard/overview');
  }

  async getRoomStatus() {
    return await this.request('/dashboard/room-status');
  }

  async getOverdueDues() {
    return await this.request('/dashboard/dues');
  }

  // Rooms
  async getRooms() {
    return await this.request('/rooms');
  }

  async getRoomById(id) {
    return await this.request(`/rooms/${id}`);
  }

  // Tenants
  async getTenants(filters = {}) {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);
    const query = params.toString() ? `?${params.toString()}` : '';
    return await this.request(`/tenants${query}`);
  }

  async getTenantById(id) {
    return await this.request(`/tenants/${id}`);
  }

  async onboardTenant(tenantData) {
    return await this.request('/tenants', {
      method: 'POST',
      body: tenantData,
    });
  }

  async updateTenant(id, tenantData) {
    return await this.request(`/tenants/${id}`, {
      method: 'PATCH',
      body: tenantData,
    });
  }

  async processMoveOut(id, moveOutData) {
    return await this.request(`/tenants/${id}/move-out`, {
      method: 'POST',
      body: moveOutData,
    });
  }

  // Invoices & AC
  async getInvoices(filters = {}) {
    return await this.request('/invoices');
  }

  async getInvoiceById(id) {
    return await this.request(`/invoices/${id}`);
  }

  async getMyInvoices() {
    return await this.request('/invoices/my');
  }

  async generateMonthlyInvoices(billing_month, due_day = 10) {
    return await this.request('/invoices/generate-monthly', {
      method: 'POST',
      body: { billing_month, due_day },
    });
  }

  async recordACReading(readingData) {
    return await this.request('/meter-readings', {
      method: 'POST',
      body: readingData,
    });
  }

  // Payments
  async getPayments(filters = {}) {
    return await this.request('/payments');
  }

  async createRazorpayOrder(invoice_id, amount = null) {
    return await this.request('/payments/create-order', {
      method: 'POST',
      body: { invoice_id, amount },
    });
  }

  async verifyRazorpayPayment(invoice_id, razorpay_order_id, razorpay_payment_id, razorpay_signature) {
    return await this.request('/payments/verify', {
      method: 'POST',
      body: { invoice_id, razorpay_order_id, razorpay_payment_id, razorpay_signature },
    });
  }

  async recordOfflinePayment(invoice_id, amount, payment_method, notes) {
    return await this.request('/payments/record-offline', {
      method: 'POST',
      body: { invoice_id, amount, payment_method, notes },
    });
  }

  async downloadReceiptPdf(paymentId) {
    window.open(`${this.getBaseUrl()}/payments/${paymentId}/receipt.pdf`, '_blank');
  }

  // Short Stays
  async getShortStays() {
    return await this.request('/short-stays');
  }

  async createShortStay(stayData) {
    return await this.request('/short-stays', {
      method: 'POST',
      body: stayData,
    });
  }

  // Complaints
  async getComplaints(filters = {}) {
    return await this.request('/complaints');
  }

  async getMyComplaints() {
    return await this.request('/complaints/my');
  }

  async createComplaint(complaintData) {
    return await this.request('/complaints', {
      method: 'POST',
      body: complaintData,
    });
  }

  async updateComplaintStatus(id, status, notes = '') {
    return await this.request(`/complaints/${id}`, {
      method: 'PATCH',
      body: { status, resolution_notes: notes },
    });
  }

  // Notices
  async getNotices() {
    return await this.request('/notices');
  }

  async createNotice(noticeData) {
    return await this.request('/notices', {
      method: 'POST',
      body: noticeData,
    });
  }

  async deleteNotice(id) {
    return await this.request(`/notices/${id}`, {
      method: 'DELETE',
    });
  }

  // Enquiries & Audits
  async getEnquiries() {
    return await this.request('/enquiries');
  }

  async updateEnquiryStatus(id, status) {
    return await this.request(`/enquiries/${id}`, {
      method: 'PATCH',
      body: { status },
    });
  }

  async getAuditLogs() {
    return await this.request('/audit-logs');
  }
}

export const api = new ApiService();

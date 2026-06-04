import { configureStore, createSlice } from '@reduxjs/toolkit';

// Auth Slice
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: false,
    role: null,
  },
  reducers: {
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.role = action.payload.role;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.role = null;
    },
  },
});

// Admissions Slice
const admissionsSlice = createSlice({
  name: 'admissions',
  initialState: {
    list: [
      {
        id: 'ADM-001',
        studentName: 'Priya Sharma',
        course: 'Full Stack Web Development',
        city: 'Delhi',
        phone: '9876543210',
        courseFee: 45000,
        registrationAmount: 5000,
        paymentMode: 'UPI',
        counsellorName: 'Rahul Mehta',
        counsellorEmail: 'rahul@skillcircle.in',
        batchMode: 'Weekday',
        leadGenerated: 'Website',
        reference: 'Google Ads',
        affiliate: 'SC-AFF-101',
        admissionDate: '2024-03-01',
        status: 'Active',
      },
      {
        id: 'ADM-002',
        studentName: 'Arjun Patel',
        course: 'Data Science & AI',
        city: 'Mumbai',
        phone: '9123456780',
        courseFee: 55000,
        registrationAmount: 5000,
        paymentMode: 'Bank Transfer',
        counsellorName: 'Sneha Gupta',
        counsellorEmail: 'sneha@skillcircle.in',
        batchMode: 'Weekend',
        leadGenerated: 'Social Media',
        reference: 'Instagram',
        affiliate: 'SC-AFF-102',
        admissionDate: '2024-03-05',
        status: 'Active',
      },
      {
        id: 'ADM-003',
        studentName: 'Meera Krishnan',
        course: 'UI/UX Design',
        city: 'Bangalore',
        phone: '8765432190',
        courseFee: 35000,
        registrationAmount: 3000,
        paymentMode: 'EMI',
        counsellorName: 'Rahul Mehta',
        counsellorEmail: 'rahul@skillcircle.in',
        batchMode: 'Weekday',
        leadGenerated: 'Referral',
        reference: 'Friend',
        affiliate: '',
        admissionDate: '2024-03-08',
        status: 'Pending',
      },
      {
        id: 'ADM-004',
        studentName: 'Vikram Singh',
        course: 'DevOps & Cloud',
        city: 'Hyderabad',
        phone: '7654321098',
        courseFee: 50000,
        registrationAmount: 5000,
        paymentMode: 'UPI',
        counsellorName: 'Anita Joshi',
        counsellorEmail: 'anita@skillcircle.in',
        batchMode: 'Weekend',
        leadGenerated: 'YouTube',
        reference: 'YouTube Ad',
        affiliate: 'SC-AFF-103',
        admissionDate: '2024-03-10',
        status: 'Active',
      },
      {
        id: 'ADM-005',
        studentName: 'Ritu Agarwal',
        course: 'Digital Marketing',
        city: 'Pune',
        phone: '6543210987',
        courseFee: 30000,
        registrationAmount: 2000,
        paymentMode: 'Cash',
        counsellorName: 'Sneha Gupta',
        counsellorEmail: 'sneha@skillcircle.in',
        batchMode: 'Weekday',
        leadGenerated: 'Walk-in',
        reference: 'Direct',
        affiliate: '',
        admissionDate: '2024-03-12',
        status: 'Cancelled',
      },
    ],
  },
  reducers: {
    addAdmission: (state, action) => {
      state.list.unshift(action.payload);
    },
    updateAdmission: (state, action) => {
      const idx = state.list.findIndex(a => a.id === action.payload.id);
      if (idx !== -1) state.list[idx] = action.payload;
    },
    deleteAdmission: (state, action) => {
      state.list = state.list.filter(a => a.id !== action.payload);
    },
  },
});

export const { login, logout } = authSlice.actions;
export const { addAdmission, updateAdmission, deleteAdmission } = admissionsSlice.actions;

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    admissions: admissionsSlice.reducer,
  },
});

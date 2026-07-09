// ======================================
// Backend API URL
// ======================================

const API_BASE_URL = "http://localhost:5000/api";

// ======================================
// Authentication APIs
// ======================================

const REGISTER_API = `${API_BASE_URL}/auth/register`;

const LOGIN_API = `${API_BASE_URL}/auth/login`;

// ======================================
// Issue APIs
// ======================================

const CREATE_ISSUE_API = `${API_BASE_URL}/issues`;

const GET_ALL_ISSUES_API = `${API_BASE_URL}/issues`;

const MY_ISSUES_API = `${API_BASE_URL}/issues/my`;

// ======================================
// Admin APIs
// ======================================

const DASHBOARD_API = `${API_BASE_URL}/admin/dashboard`;

const USERS_API = `${API_BASE_URL}/admin/users`;

const ADMIN_ISSUES_API = `${API_BASE_URL}/admin/issues`;

const UPDATE_ISSUE_STATUS_API = `${API_BASE_URL}/admin/issues`;

const ADMIN_CATEGORY_API = `${API_BASE_URL}/admin/categories`;

// ======================================
// Public Category API
// ======================================

const CATEGORY_API = `${API_BASE_URL}/categories`;

// ======================================
// Local Storage Keys
// ======================================

const TOKEN_KEY = "token";

const USER_KEY = "user";
import axios from "axios";

// Central API configuration for the GRS frontend (YuvaIntern Week 4).
//
// Before Week 4 every page built its own request URL with the backend
// address hardcoded (http://localhost:5000, in 63 places across 20 files).
// Pages that are touched from Week 4 onward use this shared instance
// instead, so the backend address lives in exactly one place. The other
// pages still use their hardcoded URLs — migrating all of them is
// follow-up work, not part of this week's change (see the Week 4 report).
//
// The address can be overridden without editing code: create a
// client/.env file (see client/.env.example) with
// VITE_API_BASE_URL=http://your-backend-host:5000
// and restart the Vite dev server. The default is the local backend.
export const API_BASE =
    import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

// Shared Axios instance. Callers pass only the API path, for example:
//   import { api } from "../api";
//   const res = await api.get(`/api/complaint/${id}`);
export const api = axios.create({
    baseURL: API_BASE,
});

export default api;

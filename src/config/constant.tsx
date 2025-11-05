let BACKEND_SERVER: string | null = null;

if (import.meta.env.VITE_API_BASE_URL) {
  BACKEND_SERVER = import.meta.env.VITE_API_BASE_URL;
} else {
  BACKEND_SERVER = "http://192.168.1.43:5000"; // old server IP
}

export const API_SERVER: any = BACKEND_SERVER;

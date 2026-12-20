import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type AppointmentRequest = {
  id: string;
  department: string;
  doctor: string;
  date: string;
  time: string;
  name: string;
  email: string;
  createdAt: string;
};

type AppContextValue = {
  theme: "light" | "dark";
  toggleTheme: () => void;
  favorites: string[];
  toggleFavorite: (doctorId: string) => void;
  isFavorite: (doctorId: string) => boolean;
  appointments: AppointmentRequest[];
  addAppointment: (appointment: Omit<AppointmentRequest, "id" | "createdAt">) => void;
  recentlyViewed: string[];
  addRecentlyViewed: (doctorId: string) => void;
  toast: { message: string; type: "success" | "info" } | null;
  notify: (message: string, type?: "success" | "info") => void;
  patientName: string;
  setPatientName: (name: string) => void;
};

const Context = createContext<AppContextValue | null>(null);

function readStored<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) as T : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">(() => readStored("mcp-theme", "light"));
  const [favorites, setFavorites] = useState<string[]>(() => readStored("mcp-favorites", []));
  const [appointments, setAppointments] = useState<AppointmentRequest[]>(() => readStored("mcp-appointments", []));
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => readStored("mcp-recent-doctors", []));
  const [patientName, setPatientNameState] = useState(() => readStored("mcp-patient-name", "Alex Morgan"));
  const [toast, setToast] = useState<AppContextValue["toast"]>(null);

  const toggleTheme = useCallback(() => setTheme((current) => current === "light" ? "dark" : "light"), []);
  const toggleFavorite = useCallback((doctorId: string) => setFavorites((current) => current.includes(doctorId) ? current.filter((id) => id !== doctorId) : [...current, doctorId]), []);
  const addAppointment = useCallback((appointment: Omit<AppointmentRequest, "id" | "createdAt">) => setAppointments((current) => [{ ...appointment, id: `demo-${Date.now()}`, createdAt: new Date().toISOString() }, ...current]), []);
  const addRecentlyViewed = useCallback((doctorId: string) => setRecentlyViewed((current) => [doctorId, ...current.filter((id) => id !== doctorId)].slice(0, 5)), []);
  const notify = useCallback((message: string, type: "success" | "info" = "success") => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("mcp-theme", JSON.stringify(theme));
  }, [theme]);
  useEffect(() => localStorage.setItem("mcp-favorites", JSON.stringify(favorites)), [favorites]);
  useEffect(() => localStorage.setItem("mcp-appointments", JSON.stringify(appointments)), [appointments]);
  useEffect(() => localStorage.setItem("mcp-recent-doctors", JSON.stringify(recentlyViewed)), [recentlyViewed]);
  useEffect(() => localStorage.setItem("mcp-patient-name", JSON.stringify(patientName)), [patientName]);

  const value = useMemo<AppContextValue>(() => ({
    theme,
    toggleTheme,
    favorites,
    toggleFavorite,
    isFavorite: (doctorId) => favorites.includes(doctorId),
    appointments,
    addAppointment,
    recentlyViewed,
    addRecentlyViewed,
    toast,
    notify,
    patientName,
    setPatientName: setPatientNameState,
  }), [theme, toggleTheme, favorites, toggleFavorite, appointments, addAppointment, recentlyViewed, addRecentlyViewed, toast, notify, patientName]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useApp() {
  const context = useContext(Context);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
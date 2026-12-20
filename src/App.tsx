import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { AppProvider } from "./context/AppContext";
import { Footer, Navbar } from "./components/Layout";
import { ToastNotification } from "./components/UI";
import { articles } from "./data/articles";
import { departments } from "./data/departments";
import { doctors } from "./data/doctors";
import { services } from "./data/services";
import {
  AboutPage, ArticlePage, AppointmentPage, ContactPage, DashboardPage, DepartmentDetailsPage,
  DepartmentsPage, DoctorProfilePage, DoctorsPage, FAQPage, FacilitiesPage, HomePage,
  JournalPage, LoginPage, NotFoundPage, PackagesPage, ServiceDetailsPage, ServicesPage,
  SearchPage, TestimonialsPage,
} from "./pages/Pages";

const pageDescriptions: Record<string, string> = {
  "/": "Medix brings compassionate healthcare, experienced specialists and modern medical services together in one premium hospital website template.",
  "/about": "Learn about the fictional Medix organization, its values, healthcare philosophy and customizable story.",
  "/departments": "Explore twelve sample medical departments and specialties in the Medix directory.",
  "/doctors": "Search and filter fictional sample doctors by name, specialty, department and experience.",
  "/search": "Search across fictional Medix doctors, departments, services and educational articles.",
  "/services": "Explore general consultations, checkups, diagnostics, emergency information and other sample healthcare services.",
  "/appointment": "Request a fictional appointment through a frontend-only, multi-step demonstration flow.",
  "/dashboard": "A frontend patient dashboard with sample appointments, saved doctors and local preferences. No medical records are stored.",
  "/facilities": "Explore illustrative Medix hospital facilities and equipment photography.",
  "/packages": "Compare three customizable health package examples with demonstration-only prices.",
  "/journal": "Read general educational articles about wellness, lifestyle, nutrition, fitness and preventive healthcare.",
  "/testimonials": "View fictional patient testimonial examples for the Medix healthcare website template.",
  "/contact": "Find editable sample contact information and submit a frontend-only contact form demonstration.",
  "/faq": "Search common appointment, department, service, facility and emergency information questions.",
  "/login": "Open the Medix demo patient space. No authentication or account creation is performed.",
};

function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.search, location.hash]);
  return null;
}

function PageMeta() {
  const location = useLocation();
  useEffect(() => {
    const path = location.pathname;
    let title = "Medix | Your Health. Our Priority.";
    if (path.startsWith("/departments/")) title = `${departments.find((item) => item.slug === path.split("/")[2])?.name || "Department"} | Medix`;
    else if (path.startsWith("/doctors/")) title = `${doctors.find((item) => item.slug === path.split("/")[2])?.name || "Doctor profile"} | Medix`;
    else if (path.startsWith("/services/")) title = `${services.find((item) => item.slug === path.split("/")[2])?.name || "Service"} | Medix`;
    else if (path.startsWith("/journal/")) title = `${articles.find((item) => item.slug === path.split("/")[2])?.title || "Health journal"} | Medix`;
    else if (path.startsWith("/dashboard")) title = "Patient dashboard | Medix";
    else {
      const labels: Record<string, string> = {
        "/about": "About us", "/departments": "Medical departments", "/doctors": "Doctor directory",
        "/services": "Medical services", "/appointment": "Appointment request", "/facilities": "Facilities & equipment",
        "/packages": "Pricing & health packages", "/journal": "Health journal", "/testimonials": "Patient testimonials",
        "/contact": "Contact & location", "/faq": "FAQs & emergency information", "/login": "Demo patient login", "/search": "Search results",
      };
      title = labels[path] ? `${labels[path]} | Medix` : title;
    }
    document.title = title;
    let description = pageDescriptions[location.pathname] || "Explore fictional sample doctors, services and helpful information with Medix.";
    if (location.pathname.startsWith("/journal/")) description = articles.find((item) => item.slug === location.pathname.split("/")[2])?.excerpt || description;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) { meta = document.createElement("meta"); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = description;
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute("content", description);
  }, [location.pathname]);
  return null;
}

function RoutedApp() {
  const location = useLocation();
  return <>
    <ScrollToTop />
    <PageMeta />
    <Navbar />
    <main id="main-content">
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/departments" element={<DepartmentsPage />} />
        <Route path="/departments/:slug" element={<DepartmentDetailsPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/doctors/:slug" element={<DoctorProfilePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailsPage />} />
        <Route path="/appointment" element={<AppointmentPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/:tab" element={<DashboardPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/journal/:slug" element={<ArticlePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
    <Footer />
    <AnimatePresence><ToastNotification /></AnimatePresence>
  </>;
}

export default function App() {
  return <AppProvider><BrowserRouter><MotionConfig reducedMotion="user"><RoutedApp /></MotionConfig></BrowserRouter></AppProvider>;
}
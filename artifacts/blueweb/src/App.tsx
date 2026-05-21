import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Chatbot } from "@/components/Chatbot";
import { LeadPopup } from "@/components/LeadPopup";
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import Process from "@/pages/Process";
import Portfolio from "@/pages/Portfolio";
import Contact from "@/pages/Contact";
import Pricing from "@/pages/Pricing";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import About from "@/pages/About";
import FAQ from "@/pages/FAQ";
import ROICalculator from "@/pages/ROICalculator";
import CaseStudy from "@/pages/CaseStudy";
import PackageRecommender from "@/pages/PackageRecommender";
import Diagnostic from "@/pages/Diagnostic";
import IndustriesHub from "@/pages/industries/IndustriesHub";
import MedSpa from "@/pages/industries/MedSpa";
import Dental from "@/pages/industries/Dental";
import SkinClinic from "@/pages/industries/SkinClinic";
import { AdminLayout } from "@/admin/AdminLayout";
import AdminDashboard from "@/admin/pages/AdminDashboard";
import AdminPricing from "@/admin/pages/AdminPricing";
import AdminPortfolio from "@/admin/pages/AdminPortfolio";
import AdminLeads from "@/admin/pages/AdminLeads";
import AdminAgencyOS from "@/admin/pages/AdminAgencyOS";
import AdminBlog from "@/admin/pages/AdminBlog";

const queryClient = new QueryClient();

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#070A13] text-[#F7F5DE]">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <Chatbot />
      <LeadPopup />
    </div>
  );
}

function AdminRoute({ component: Component }: { component: React.ComponentType }) {
  return (
    <AdminLayout>
      <Component />
    </AdminLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Layout><Home /></Layout>} />
      <Route path="/about" component={() => <Layout><About /></Layout>} />
      <Route path="/services" component={() => <Layout><Services /></Layout>} />
      <Route path="/pricing" component={() => <Layout><Pricing /></Layout>} />
      <Route path="/process" component={() => <Layout><Process /></Layout>} />
      <Route path="/portfolio" component={() => <Layout><Portfolio /></Layout>} />
      <Route path="/contact" component={() => <Layout><Contact /></Layout>} />
      <Route path="/blog" component={() => <Layout><Blog /></Layout>} />
      <Route path="/blog/:slug" component={() => <Layout><BlogPost /></Layout>} />
      <Route path="/faq" component={() => <Layout><FAQ /></Layout>} />
      <Route path="/roi-calculator" component={() => <Layout><ROICalculator /></Layout>} />
      <Route path="/case-study/femmederma" component={() => <Layout><CaseStudy /></Layout>} />
      <Route path="/package-recommender" component={() => <Layout><PackageRecommender /></Layout>} />
      <Route path="/diagnostic" component={() => <Layout><Diagnostic /></Layout>} />
      <Route path="/industries" component={() => <Layout><IndustriesHub /></Layout>} />
      <Route path="/industries/med-spa" component={() => <Layout><MedSpa /></Layout>} />
      <Route path="/industries/dental" component={() => <Layout><Dental /></Layout>} />
      <Route path="/industries/skin-clinic" component={() => <Layout><SkinClinic /></Layout>} />

      <Route path="/admin" component={() => <AdminRoute component={AdminDashboard} />} />
      <Route path="/admin/leads" component={() => <AdminRoute component={AdminLeads} />} />
      <Route path="/admin/pricing" component={() => <AdminRoute component={AdminPricing} />} />
      <Route path="/admin/portfolio" component={() => <AdminRoute component={AdminPortfolio} />} />
      <Route path="/admin/blog" component={() => <AdminRoute component={AdminBlog} />} />
      <Route path="/admin/agency-os" component={() => <AdminRoute component={AdminAgencyOS} />} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

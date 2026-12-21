import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { AgencyProvider } from "@/contexts/AgencyContext";
import { AppDataProvider } from "@/contexts/AppDataContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import Dashboard from "./pages/Dashboard";
import Proposals from "./pages/Proposals";
import Documentation from "./pages/Documentation";
import AccessControl from "./pages/AccessControl";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import AdminAgencies from "./pages/AdminAgencies";
import StockProposals from "./pages/StockProposals";
import FileExchange from "./pages/FileExchange";
import React, { useState, Suspense } from "react";
import DocumentationSubmit from "./pages/DocumentationSubmit";
import ProjetistasControl from "./pages/ProjetistasControl";
import PlatformDocumentation from "./pages/PlatformDocumentation";
import CertificatesAutomator from "./pages/CertificatesAutomator";
import ProjetistaRegister from "./pages/ProjetistaRegister";
import ProjetistaDashboard from "./pages/ProjetistaDashboard";
const PronafA2Page = React.lazy(() => import("./pages/PLANILHA PRONAF/PronafA2Page"));
const ParametrosTecnicosPage = React.lazy(() => import("./pages/ParametrosTecnicosPage"));
const ApresentacaoBnbPage = React.lazy(() => import("./pages/apresentacao/ApresentacaoBnbPage"));
import { PermissionGate } from "@/components/auth/PermissionGate";
import { Loader2 } from "lucide-react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;

  return <AppLayout>{children}</AppLayout>;
}

function ProtectedFullScreenRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050d0a]">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;

  return <>{children}</>;
}

function AuthRoute() {
  const { user, loading, role } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  if (user) {
    if (role === "projetista") {
      return <Navigate to="/painel-projetista" replace />;
    }
    return <Navigate to="/" replace />;
  }
  return <Auth />;
}

function HomeRoute() {
  const { role, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  if (role === "projetista") {
    return <Navigate to="/painel-projetista" replace />;
  }
  return (
    <PermissionGate permission="can_view_dashboard" showError>
      <Dashboard />
    </PermissionGate>
  );
}

import { SplashScreen } from "@/components/SplashScreen";

const AppRoutes = () => (
  <Routes>
    <Route path="/auth" element={<AuthRoute />} />
    <Route path="/" element={<ProtectedRoute><HomeRoute /></ProtectedRoute>} />
    <Route path="/painel-projetista" element={<ProtectedRoute><ProjetistaDashboard /></ProtectedRoute>} />
    <Route path="/propostas" element={<ProtectedRoute><PermissionGate permission="can_view_proposals" showError><Proposals /></PermissionGate></ProtectedRoute>} />
    <Route path="/estoque" element={<ProtectedRoute><PermissionGate permission="can_view_proposals" showError><StockProposals /></PermissionGate></ProtectedRoute>} />
    <Route path="/troca-arquivos" element={<ProtectedRoute><PermissionGate permission="can_view_proposals" showError><FileExchange /></PermissionGate></ProtectedRoute>} />
    <Route path="/projetistas" element={<ProtectedRoute><PermissionGate permission="can_view_proposals" showError><ProjetistasControl /></PermissionGate></ProtectedRoute>} />
    <Route path="/cadastro-projetista" element={<ProjetistaRegister />} />
    <Route path="/enviar-documentacao" element={<DocumentationSubmit />} />
    <Route path="/documentacao" element={<ProtectedRoute><PermissionGate permission="can_view_documentation" showError><Documentation /></PermissionGate></ProtectedRoute>} />
    <Route path="/automatizador-certidoes" element={<ProtectedRoute><PermissionGate permission="can_view_documentation" showError><CertificatesAutomator /></PermissionGate></ProtectedRoute>} />
    <Route path="/controle-acesso" element={<ProtectedRoute><PermissionGate permission="can_view_access_control" showError><AccessControl /></PermissionGate></ProtectedRoute>} />
    <Route path="/admin/agencies" element={<ProtectedRoute><PermissionGate requireAdmin showError><AdminAgencies /></PermissionGate></ProtectedRoute>} />
    <Route path="/documentacao-plataforma" element={<ProtectedRoute><PlatformDocumentation /></ProtectedRoute>} />
    <Route
      path="/apresentacao"
      element={
        <ProtectedFullScreenRoute>
          <PermissionGate permission="can_view_dashboard" showError>
            <Suspense
              fallback={
                <div className="min-h-screen flex items-center justify-center bg-[#050d0a]">
                  <Loader2 className="h-8 w-8 animate-spin text-emerald-400" />
                </div>
              }
            >
              <ApresentacaoBnbPage />
            </Suspense>
          </PermissionGate>
        </ProtectedFullScreenRoute>
      }
    />
    <Route
      path="/pronaf-a2"
      element={
        <ProtectedRoute>
          <PermissionGate permission="can_view_pronaf_a2" showError>
            <Suspense
              fallback={
                <div className="flex items-center justify-center min-h-[50vh]">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              }
            >
              <PronafA2Page />
            </Suspense>
          </PermissionGate>
        </ProtectedRoute>
      }
    />
    <Route
      path="/parametros-tecnicos"
      element={
        <ProtectedRoute>
          <PermissionGate permission="can_view_parametros_tecnicos" showError>
            <Suspense
              fallback={
                <div className="flex items-center justify-center min-h-[50vh]">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              }
            >
              <ParametrosTecnicosPage />
            </Suspense>
          </PermissionGate>
        </ProtectedRoute>
      }
    />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinished={() => setShowSplash(false)} />;
  }

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AuthProvider>
              <AgencyProvider>
                <AppDataProvider>
                  <AppRoutes />
                </AppDataProvider>
              </AgencyProvider>
            </AuthProvider>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;

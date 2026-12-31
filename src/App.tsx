import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

// Componentes de Proteção
import { PrivateRoute } from "@/components/PrivateRoute";

// Páginas Públicas (Site Institucional SerClin)
import Home from "@/pages/Home";
import Sobre from "@/pages/public/Sobre";
import Empresas from "@/pages/public/Empresas";
import Escolas from "@/pages/public/Escolas";
import Escritorios from "@/pages/public/Escritorios";
import Familias from "@/pages/public/Familias";
import Laudos from "@/pages/public/Laudos";
import SerClinSocial from "@/pages/public/SerClinSocial";
import Conteudo from "@/pages/public/Conteudo";
import Contato from "@/pages/public/Contato";
import PortalPaciente from "@/pages/public/PortalPaciente";

// Páginas Públicas Auxiliares e Acesso
import { Login } from "@/pages/Login";
import { RedefinirSenha } from "@/pages/RedefinirSenha";
import { Validar } from "@/pages/Validar";
import Obrigado from "@/pages/Obrigado";

// Páginas do Sistema (Privadas)
import { Dashboard } from "@/pages/Dashboard";
import { CadastroUsuario } from "@/pages/CadastroUsuario";
import { Pacientes } from "@/pages/Pacientes";
import { Prontuario } from "@/pages/Prontuario";
import { Acessos } from "@/pages/Acessos";
import { Horarios } from "@/pages/Horarios";
import { Lembretes } from "@/pages/Lembretes";

// Páginas Financeiras (Privadas)
import { Planos } from "@/pages/Planos";
import { Despesas } from "@/pages/Despesas";
import { Repasses } from "@/pages/Repasses";
import { Fechamento } from "@/pages/Fechamento";

function App() {
  return (
    <TooltipProvider>
      <BrowserRouter>
        <Routes>
          {/* Rotas Públicas do Site Institucional */}
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/empresas" element={<Empresas />} />
          <Route path="/escolas" element={<Escolas />} />
          <Route path="/escritorios" element={<Escritorios />} />
          <Route path="/familias" element={<Familias />} />
          <Route path="/laudos" element={<Laudos />} />
          <Route path="/serclin-social" element={<SerClinSocial />} />
          <Route path="/conteudo" element={<Conteudo />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/portal" element={<PortalPaciente />} />

          {/* Rotas Públicas Auxiliares */}
          <Route path="/login" element={<Login />} />
          <Route path="/redefinir-senha" element={<RedefinirSenha />} />
          <Route path="/validar/:id" element={<Validar />} />
          <Route path="/obrigado" element={<Obrigado />} />

          {/* Rotas Privadas (Sistema SerClin) */}
          <Route
            path="/sistema"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* Gestão e Equipe */}
          <Route
            path="/sistema/lembretes"
            element={
              <PrivateRoute>
                <Lembretes />
              </PrivateRoute>
            }
          />
          <Route
            path="/sistema/horarios"
            element={
              <PrivateRoute>
                <Horarios />
              </PrivateRoute>
            }
          />
          <Route
            path="/sistema/acessos"
            element={
              <PrivateRoute>
                <Acessos />
              </PrivateRoute>
            }
          />
          <Route
            path="/sistema/cadastro"
            element={
              <PrivateRoute>
                <CadastroUsuario />
              </PrivateRoute>
            }
          />

          {/* Financeiro e Fechamento */}
          <Route
            path="/sistema/planos"
            element={
              <PrivateRoute>
                <Planos />
              </PrivateRoute>
            }
          />
          <Route
            path="/sistema/despesas"
            element={
              <PrivateRoute>
                <Despesas />
              </PrivateRoute>
            }
          />
          <Route
            path="/sistema/repasses"
            element={
              <PrivateRoute>
                <Repasses />
              </PrivateRoute>
            }
          />
          <Route
            path="/sistema/fechamento"
            element={
              <PrivateRoute>
                <Fechamento />
              </PrivateRoute>
            }
          />

          {/* Pacientes e Prontuários */}
          <Route
            path="/sistema/pacientes"
            element={
              <PrivateRoute>
                <Pacientes />
              </PrivateRoute>
            }
          />
          <Route
            path="/sistema/pacientes/:id"
            element={
              <PrivateRoute>
                <Prontuario />
              </PrivateRoute>
            }
          />
        </Routes>

        {/* Notificações flutuantes do sistema */}
        <Toaster position="top-right" />
      </BrowserRouter>
    </TooltipProvider>
  );
}

export default App;

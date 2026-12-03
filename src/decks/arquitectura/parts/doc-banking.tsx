import type { DBoundary, DEdge, DNode } from './doc';
import { C4_COLORS } from './doc';

/** The "Internet Banking System" example from c4model.com, redrawn for each C4 level. */

export interface C4Level {
  n: number;
  name: string;
  nodes: readonly DNode[];
  edges: readonly DEdge[];
  boundaries: readonly DBoundary[];
  /** Node we zoom into to reach the next level. */
  focusId?: string;
  scale?: number;
}

const ext = { kind: 'external' } as const;

export const LEVEL_CONTEXT: C4Level = {
  n: 1,
  name: 'Contexto',
  focusId: 'ibs',
  nodes: [
    { id: 'person', x: 50, y: 21, w: 13, h: 10, kind: 'person', name: 'Cliente del banco', tech: 'Persona', desc: 'Tiene cuentas personales' },
    { id: 'ibs', x: 50, y: 55, w: 15, h: 12, kind: 'system', name: 'Internet Banking System', tech: 'Sistema de software', desc: 'Ver cuentas y hacer pagos' },
    { id: 'email', x: 86, y: 55, w: 13, h: 11, ...ext, name: 'Sistema de e-mail', tech: 'Sistema existente', desc: 'Microsoft Exchange interno' },
    { id: 'mainframe', x: 50, y: 89, w: 15, h: 10, ...ext, name: 'Mainframe bancario', tech: 'Sistema existente', desc: 'Clientes, cuentas, transacciones' },
  ],
  edges: [
    { from: 'person', to: 'ibs', label: 'consulta saldos y paga' },
    { from: 'ibs', to: 'email', label: 'envía e-mails usando' },
    { from: 'email', to: 'person', label: 'envía e-mails a' },
    { from: 'ibs', to: 'mainframe', label: 'obtiene datos y hace pagos' },
  ],
  boundaries: [],
};

export const LEVEL_CONTAINERS: C4Level = {
  n: 2,
  name: 'Contenedores',
  focusId: 'api',
  nodes: [
    { id: 'person', x: 37, y: 13, w: 11, h: 8, kind: 'person', name: 'Cliente del banco', tech: 'Persona' },
    { id: 'web', x: 13, y: 45, w: 11, h: 10, kind: 'container', name: 'Web Application', tech: 'Java, Spring MVC', desc: 'Entrega la SPA' },
    { id: 'spa', x: 37, y: 45, w: 11, h: 10, kind: 'browser', name: 'Single-Page App', tech: 'JavaScript, Angular' },
    { id: 'mobile', x: 60, y: 45, w: 11, h: 10, kind: 'mobile', name: 'Mobile App', tech: 'Xamarin' },
    { id: 'email', x: 88, y: 45, w: 11, h: 10, ...ext, name: 'Sistema de e-mail', tech: 'Sistema existente' },
    { id: 'db', x: 13, y: 82, w: 11, h: 10, kind: 'db', name: 'Base de datos', tech: 'Oracle' },
    { id: 'api', x: 46, y: 82, w: 11, h: 10, kind: 'container', name: 'API Application', tech: 'Java, Spring MVC', desc: 'API JSON/HTTPS' },
    { id: 'mainframe', x: 88, y: 82, w: 11, h: 10, ...ext, name: 'Mainframe bancario', tech: 'Sistema existente' },
  ],
  edges: [
    { from: 'person', to: 'web', label: 'visita bigbank.com' },
    { from: 'person', to: 'spa' },
    { from: 'person', to: 'mobile' },
    { from: 'web', to: 'spa', label: 'entrega' },
    { from: 'spa', to: 'api', label: 'JSON/HTTPS' },
    { from: 'mobile', to: 'api' },
    { from: 'api', to: 'db', label: 'lee y escribe' },
    { from: 'api', to: 'mainframe', label: 'XML/HTTPS' },
    { from: 'api', to: 'email', label: 'envía e-mails' },
  ],
  boundaries: [{ x1: 1.5, y1: 27, x2: 72, y2: 99, label: 'Internet Banking System [Sistema de software]', color: C4_COLORS.system }],
};

const comp = { kind: 'component', w: 14, h: 9 } as const;

export const LEVEL_COMPONENTS: C4Level = {
  n: 3,
  name: 'Componentes',
  focusId: 'facade',
  nodes: [
    { id: 'spa', x: 30, y: 9, w: 12, h: 8, kind: 'browser', name: 'Single-Page App', tech: 'Contenedor' },
    { id: 'mobile', x: 70, y: 9, w: 12, h: 8, kind: 'mobile', name: 'Mobile App', tech: 'Contenedor' },
    { id: 'signin', x: 16, y: 37, ...comp, name: 'Sign In Controller', tech: 'Spring MVC Controller', desc: 'Iniciar sesión' },
    { id: 'reset', x: 50, y: 37, ...comp, name: 'Reset Password Controller', tech: 'Spring MVC Controller', desc: 'Resetear contraseña' },
    { id: 'accounts', x: 84, y: 37, ...comp, name: 'Accounts Summary Controller', tech: 'Spring MVC Controller', desc: 'Resumen de cuentas' },
    { id: 'security', x: 16, y: 64, ...comp, name: 'Security Component', tech: 'Spring Bean', desc: 'Login, contraseñas' },
    { id: 'emailc', x: 50, y: 64, ...comp, name: 'E-mail Component', tech: 'Spring Bean', desc: 'Envía e-mails' },
    { id: 'facade', x: 84, y: 64, ...comp, name: 'Mainframe Facade', tech: 'Spring Bean', desc: 'Fachada del mainframe' },
    { id: 'db', x: 16, y: 92, w: 12, h: 7, kind: 'db', name: 'Base de datos', tech: 'Contenedor' },
    { id: 'email', x: 50, y: 92, w: 12, h: 7, ...ext, name: 'Sistema de e-mail' },
    { id: 'mainframe', x: 84, y: 92, w: 12, h: 7, ...ext, name: 'Mainframe bancario' },
  ],
  edges: [
    { from: 'spa', to: 'signin', label: 'JSON/HTTPS', labelAt: 0.35 },
    { from: 'spa', to: 'reset' },
    { from: 'spa', to: 'accounts' },
    { from: 'mobile', to: 'signin' },
    { from: 'mobile', to: 'reset' },
    { from: 'mobile', to: 'accounts', label: 'JSON/HTTPS', labelAt: 0.35 },
    { from: 'signin', to: 'security', label: 'usa' },
    { from: 'reset', to: 'security', label: 'usa', labelAt: 0.6 },
    { from: 'reset', to: 'emailc', label: 'usa' },
    { from: 'accounts', to: 'facade', label: 'usa' },
    { from: 'security', to: 'db', label: 'SQL/TCP' },
    { from: 'emailc', to: 'email', label: 'envía e-mails' },
    { from: 'facade', to: 'mainframe', label: 'XML/HTTPS' },
  ],
  boundaries: [{ x1: 1.5, y1: 24, x2: 98.5, y2: 79, label: 'API Application [Contenedor]', color: C4_COLORS.container }],
};

const cls = { kind: 'class', w: 16, h: 7 } as const;

export const LEVEL_CODE: C4Level = {
  n: 4,
  name: 'Código',
  scale: 0.95,
  nodes: [
    { id: 'iface', x: 40, y: 11, ...cls, name: 'MainframeBankingSystemFacade', tech: 'interface' },
    { id: 'ibsEx', x: 82, y: 11, ...cls, name: 'InternetBankingSystemException' },
    { id: 'impl', x: 40, y: 38, ...cls, name: 'MainframeBankingSystemFacadeImpl' },
    { id: 'mbsEx', x: 82, y: 38, ...cls, name: 'MainframeBankingSystemException' },
    { id: 'req', x: 13, y: 63, ...cls, w: 12, name: 'GetBalanceRequest' },
    { id: 'conn', x: 44, y: 65, ...cls, w: 13, name: 'BankingSystemConnection' },
    { id: 'resp', x: 78, y: 63, ...cls, w: 12, name: 'GetBalanceResponse' },
    { id: 'areq', x: 22, y: 89, ...cls, w: 12, name: 'AbstractRequest', tech: 'abstract' },
    { id: 'aresp', x: 68, y: 89, ...cls, w: 12, name: 'AbstractResponse' },
  ],
  edges: [
    { from: 'impl', to: 'iface', head: 'triangle' },
    { from: 'mbsEx', to: 'ibsEx', head: 'triangle', isDashed: false },
    { from: 'impl', to: 'mbsEx', label: 'lanza' },
    { from: 'impl', to: 'req', label: 'crea' },
    { from: 'impl', to: 'conn', label: 'usa' },
    { from: 'impl', to: 'resp', label: 'parsea' },
    { from: 'conn', to: 'areq', label: 'envía' },
    { from: 'conn', to: 'aresp', label: 'recibe' },
    { from: 'req', to: 'areq', head: 'triangle', isDashed: false },
    { from: 'resp', to: 'aresp', head: 'triangle', isDashed: false },
  ],
  boundaries: [{ x1: 1.5, y1: 25, x2: 98.5, y2: 99, label: 'com.bigbankplc.internetbanking.component.mainframe', color: C4_COLORS.code }],
};

export const C4_LEVELS: readonly C4Level[] = [LEVEL_CONTEXT, LEVEL_CONTAINERS, LEVEL_COMPONENTS, LEVEL_CODE];

/** The product name is not final (PRD, "Open decisions"). Change it only here. */
export const NAME = "ScopeGuard";

/** Limits shown in the interface and enforced on the server. */
export const LIMITS = {
  password: 10,
  title: 80,
  name: 80,
  message: 500,
  /** Long text that has no limit in the design. Stops abuse only. */
  text: 5000,
  listItems: 50,
} as const;

export const DAYS_BEFORE_REMINDER = 3;
export const DAYS_TO_FIX_PAYMENT = 14;
export const DAYS_EXPORT_KEPT = 7;
export const DAYS_TO_RESTORE = 30;

/** Every address in the app, so that no link is written twice. */
export const PATHS = {
  home: "/",
  signup: "/signup",
  login: "/login",
  reset: "/reset",
  confirmEmail: "/confirm-email",
  welcome: "/welcome",
  dashboard: "/dashboard",
  closedProjects: "/dashboard?tab=closed",
  deletedProjects: "/dashboard?tab=deleted",
  newProject: "/projects/new",
  plans: "/plans",
  account: "/account",
  closeAccount: "/account/close",
  terms: "/info/terms",
  privacy: "/info/privacy",
  help: "/info/help",
  google: "/api/auth/google",
  confirm: (token: string) => `/confirm/${token}`,
  newPassword: (token: string) => `/reset/${token}`,
  portal: (token: string) => `/portal/${token}`,
  /** The portal, opened at a reply. */
  portalReply: (token: string, id: string) => `/portal/${token}?reply=${id}`,
  portalRequest: (token: string, id: string) => `/portal/${token}/requests/${id}`,
  suggest: (token: string) => `/portal/${token}/suggest`,
  project: (id: string) => `/projects/${id}`,
  editProject: (id: string) => `/projects/${id}/edit`,
  closeProject: (id: string) => `/projects/${id}/close`,
  record: (id: string) => `/projects/${id}/record`,
  request: (projectId: string, id: string) => `/projects/${projectId}?request=${id}`,
  improvement: (projectId: string, id: string) => `/projects/${projectId}?improvement=${id}`,
  reviewImprovement: (projectId: string, id: string) => `/projects/${projectId}/requests/new?improvement=${id}`,
  newRequest: (projectId: string) => `/projects/${projectId}/requests/new`,
  draft: (projectId: string, id: string) => `/projects/${projectId}/requests/new?draft=${id}`,
  copy: (projectId: string, id: string) => `/projects/${projectId}/requests/new?copy=${id}`,
  send: (projectId: string, id: string) => `/projects/${projectId}/requests/${id}/send`,
  preview: (projectId: string, id: string) => `/projects/${projectId}/requests/${id}/preview`,
  exportFile: (id: string) => `/account/export/${id}`,
} as const;

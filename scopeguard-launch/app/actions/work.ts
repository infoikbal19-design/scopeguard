"use server";

import { EMPTY_PROJECT, EMPTY_REQUEST, readForm, validateEmail, validateProject, validateReply, validateSend, type RequestForm } from "@/lib/validation";
import { accountForm, forAccount, text } from "@/server/action";
import { deleteProject, restoreProject } from "@/server/deleted-projects";
import { markImprovementSeen, replyToImprovement } from "@/server/improvements";
import { chooseActive, closeProject, createProject, editProject } from "@/server/projects";
import { deleteDraft, includeRequest, markSeen, reply, saveDraft, sendAgain, sendRequest, withdrawRequest } from "@/server/requests";

export const createProjectAction = accountForm(EMPTY_PROJECT, validateProject("USD"), createProject);
export const editProjectAction = accountForm(EMPTY_PROJECT, validateProject("USD"), (account, form, id: string) => editProject(account, text(id), form));
export const closeProjectAction = forAccount((account, id: string) => closeProject(account, text(id)));
export const chooseActiveAction = forAccount((account, id: string) => chooseActive(account, text(id)));

export const deleteProjectAction = forAccount((account, id: string, writes: number) => deleteProject(account, text(id), Number(writes) || 0));
export const restoreProjectAction = forAccount((account, id: string) => restoreProject(account, text(id)));

/** Drafts are saved as they are, even if a field is still wrong. The rules are checked when it is sent. */
export const saveDraftAction = forAccount((account, projectId: string, id: string | null, form: RequestForm, improvementId: string | null = null) => saveDraft(account, text(projectId), id && text(id), readForm(form, EMPTY_REQUEST), improvementId && text(improvementId)));
export const deleteDraftAction = forAccount((account, id: string) => deleteDraft(account, text(id)));
export const includeRequestAction = forAccount((account, id: string) => includeRequest(account, text(id)));

export const emailRequestAction = accountForm({ to: "", message: "" }, validateSend, (account, form, id: string) => sendRequest(account, text(id), form));
export const linkRequestAction = forAccount((account, id: string) => sendRequest(account, text(id), "link"));
export const sendAgainAction = forAccount((account, id: string) => sendAgain(account, text(id)));
export const correctClientEmailAction = accountForm({ email: "" }, validateEmail, (account, { email }, id: string) => sendAgain(account, text(id), email));
export const withdrawAction = forAccount((account, id: string) => withdrawRequest(account, text(id)));
export const markSeenAction = forAccount(async (account, id: string) => { await markSeen(account, text(id)); return { ok: true } as const; });
export const replyAction = accountForm({ reply: "" }, validateReply, (account, form, id: string) => reply(account, text(id), form.reply));

export const replyToImprovementAction = accountForm({ reply: "" }, validateReply, (account, form, id: string) => replyToImprovement(account, text(id), form.reply));
export const markImprovementSeenAction = forAccount(async (account, id: string) => { await markImprovementSeen(account, text(id)); return { ok: true } as const; });

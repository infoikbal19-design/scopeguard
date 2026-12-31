import "server-only";
import { DAYS_BEFORE_REMINDER, DAYS_EXPORT_KEPT, NAME, PATHS } from "@/lib/site";
import { compareRequest, longDate, longDateTime, money, priceSummary, quote } from "@/lib/text";
import type { AnswerRecord, Change, Improvement, LocalTime, Price, ThreadMessage } from "@/lib/types";
import { config } from "../config";
import { button, designerFoot, facts, p, small, summary, thread, type Email } from "./layout";

const url = (path: string) => config.appUrl + path;
const email = (scene: Email["scene"], subject: string, preview: string, title: string, blocks: Email["blocks"], foot = designerFoot): Email => ({ scene, subject, preview, title, blocks, foot });

/* EML-01 Account emails */
export const confirmEmail = (token: string) => email("sent", "Confirm your email", "One step left to set up your account.", "Confirm your email", [
  p("Press the button to finish creating your account. The link works for 24 hours."),
  button("Confirm email", url(PATHS.confirm(token)), { fallback: true }),
  small("If you did not sign up, you can ignore this email."),
]);
export const resetPassword = (token: string) => email("idea", "Reset your password", "The link works for 1 hour.", "Reset your password", [
  p("Press the button to choose a new password. The link works for 1 hour."),
  button("Choose a new password", url(PATHS.newPassword(token)), { fallback: true }),
  small("If you did not ask for this, you can ignore this email. Your password has not changed."),
]);
export const confirmNewEmail = (token: string) => email("sent", "Confirm your new email", "Your account keeps the old address until then.", "Confirm your new email", [
  p(`You asked to use this address for your ${NAME} account. Until you confirm it, we use your old address.`),
  button("Confirm new email", url(PATHS.confirm(token)), { fallback: true }),
]);
export const emailChanged = (newEmail: string) => email("done", "Your email was changed", "If this was not you, tell us now.", "Your email was changed", [
  p(`Your ${NAME} account now uses ${newEmail}.`), button("This was not me", url(PATHS.help), { quiet: true }),
]);
export const passwordChanged = (at: LocalTime) => email("done", "Your password was changed", "If this was not you, reset it now.", "Your password was changed", [
  p(`It was changed on ${longDateTime(at)}. Other devices were logged out.`), button("This was not me", url(PATHS.reset), { quiet: true }),
]);
export const dataReady = (id: string, until: LocalTime) => email("done", "Your file is ready", `You can download it for ${DAYS_EXPORT_KEPT} days.`, "Your file is ready", [
  p(`It has every project, request, answer and improvement. You can download it until ${longDate(until)}.`), button("Download file", url(PATHS.exportFile(id))),
]);
export const accountClosed = (at: LocalTime) => email("bye", "Your account is closed", "Your data has been deleted.", "Your account is closed", [
  p(`Your projects, requests, answers and improvements were deleted on ${longDate(at)}. Client portals no longer work.`),
  p("Any paid plan was cancelled, and you will not be charged again."),
], `This is the last email about your ${NAME} account.`);

/** What the emails about a project need to know, and the ones about a request. */
export type ProjectMail = { business: string; project: string; projectId: string; client: string; clientEmail: string; token: string };
export type RequestMail = ProjectMail & {
  requestId: string; title: string; clientMessage: string; reason: string; price: Price; change: Change;
  /** The client's improvement that this request answers. */
  suggested: string | null;
};
const seeRequest = (r: RequestMail, text = "See request") => button(text, url(PATHS.request(r.projectId, r.requestId)));
const portalRequest = (r: RequestMail) => url(PATHS.portalRequest(r.token, r.requestId));
const answerLink = (r: RequestMail) => button("See request and answer", portalRequest(r), { fallback: true });
const toClient = (r: ProjectMail, ...content: [scene: Email["scene"], subject: string, preview: string, title: string, blocks: Email["blocks"]]): Email =>
  ({ ...email(...content, `${r.business} uses ${NAME} to agree extra work. Reply to this email to write to ${r.business}.`), from: r.business });
const waitingBox = (r: RequestMail) => summary(r.title, { comparison: compareRequest("waiting", r.change, r.price) });
const approvedBox = (r: RequestMail, a: AnswerRecord, parts: [string, string][] = []) => summary(r.title, { parts, comparison: compareRequest("approved", a.change, r.price) });

const ideaMessage = (i: Improvement): ThreadMessage => ({ id: i.id, from: "client", name: i.name, text: i.text, at: i.at });

/* EML-02 */
export const notDelivered = (r: RequestMail) => email("lost", `${r.client} did not get your request`, "Check the address, or send the portal link yourself.", "Your client did not get the email", [
  p(`We could not deliver ${quote(r.title)} to ${r.clientEmail}. The request is still waiting.`),
  seeRequest(r, "Check the address"), p("You can also copy the client portal link from the project page, and send it another way."),
]);

/* EML-03 */
export const requestToApprove = (r: RequestMail, message: string) => r.suggested ? toClient(r, "add", `A price for your improvement: ${r.title}`, `${priceSummary(r.price, r.change.currency)}. Approve or decline.`, `${r.business} priced your improvement`, [
  p(`You suggested: ${quote(r.suggested)}`), ...(message ? [p(quote(message))] : []),
  summary(r.title, { parts: [["Why it is extra", r.reason]], comparison: compareRequest("waiting", r.change, r.price) }),
  answerLink(r), small("Nothing changes until you approve it."),
]) : toClient(r, "add", `Extra work for ${r.project}: ${r.title}`, `${priceSummary(r.price, r.change.currency)}. Approve or decline.`, `${r.business} sent you a request`, [
  ...(message ? [p(quote(message))] : []), waitingBox(r), answerLink(r), small("The same page shows the project’s whole history."),
]);
export const requestAgain = (r: RequestMail, sentAt: LocalTime) => toClient(r, "wait", `Still waiting for your answer: ${r.title}`, "You can approve, decline or ask a question.", "This request is waiting for you", [
  p(`${r.business} sent this on ${longDate(sentAt)}. The work does not start until you approve it.`), waitingBox(r), answerLink(r),
]);

/* EML-04 */
export function answerCopy(r: RequestMail, status: "approved" | "declined", a: AnswerRecord) {
  const see = button("See request", portalRequest(r), { quiet: true });
  if (status === "approved") {
    return toClient(r, "cheer", `You approved: ${r.title}`, "Your copy of what was agreed.", "You approved this request", [
      p(`Approved by ${a.by} on ${longDateTime(a.at)}. Keep this email as your copy.`), approvedBox(r, a, [["What was asked", quote(r.clientMessage)]]), see,
    ]);
  }
  const { budget, deadline } = a.change.before;
  return toClient(r, "calm", `You declined: ${r.title}`, "Your budget and deadline stay the same.", "You declined this request", [
    p(`Declined on ${longDateTime(a.at)}. Your budget stays at ${money(budget, a.change.currency)} and your deadline stays ${longDate(deadline)}.`),
    summary(r.title, { parts: a.comment ? [["Your comment", quote(a.comment)]] : [] }), see,
  ]);
}
export const replyToClient = (r: RequestMail, messages: ThreadMessage[]) => toClient(r, "idea", `${r.business} replied: ${r.title}`, messages.at(-1)!.text.slice(0, 90), `${r.business} replied to your question`, [
  p("The request still waits for your answer."), thread(messages, "client"), answerLink(r),
]);
export const requestWithdrawn = (r: RequestMail) => toClient(r, "bye", `Withdrawn: ${r.title}`, "You do not need to answer.", `${r.business} withdrew this request`, [
  p(`You do not need to answer ${quote(r.title)}. Your budget and deadline stay the same.`),
]);

export const replyToImprovement = (r: ProjectMail, i: Improvement) => toClient(r, "idea", `${r.business} replied to your improvement`, i.reply!.text.slice(0, 90), `${r.business} replied to your improvement`, [
  p(`This is about ${r.project}.`), thread([ideaMessage(i), i.reply!], "client"), button("See project", url(PATHS.portalReply(r.token, i.id)), { fallback: true }),
]);
export const improvementIncluded = (r: RequestMail) => toClient(r, "yes", `Included at no extra cost: ${r.title}`, "You do not need to do anything.", "Your improvement is included", [
  p("It is part of what you agreed, so there is no extra cost. The budget and deadline stay the same."),
  summary(r.title, { parts: [["You suggested", quote(r.suggested!)], ["Why it is included", r.reason]] }), button("See project", url(PATHS.portal(r.token)), { quiet: true }),
]);
/** “A”, or “A” and “B” */
const named = (titles: string[]) => titles.map(quote).join(" and ");
const about = (titles: string[]) => (titles.length === 1 ? titles[0] : `${titles.length} requests`);
export const projectDeleted = (r: ProjectMail, titles: string[]) => toClient(r, "bye", `You no longer need to answer: ${about(titles)}`, `${r.business} deleted this project.`, `${r.business} deleted this project`, [
  p(`You do not need to answer ${named(titles)}. The link to ${r.project} no longer works.`),
  p("Keep the emails you already have. They are your copy of what you approved. Reply to this email if you have a question."),
]);
export const projectRestored = (r: ProjectMail, titles: string[]) => toClient(r, "wait", `Your answer is needed again: ${about(titles)}`, `${r.business} restored this project.`, `${r.business} restored this project`, [
  p(`We told you that you no longer need to answer ${named(titles)}. That has changed, and ${titles.length === 1 ? "it is" : "they are"} waiting for your answer again.`),
  p(`The link to ${r.project} works again.`), button("See request and answer", url(PATHS.portal(r.token)), { fallback: true }),
]);

/* EML-05 */
const NEWS_FOOT = "You can turn off this kind of email in Account.";
export const newImprovement = (r: ProjectMail, i: Improvement) => email("idea", `New improvement for ${r.project}`, i.text.slice(0, 90), `${i.name} suggested an improvement`, [
  p(`It is for ${r.project}, ${r.client}. Your client sees it as “Sent” until you open it.`), thread([ideaMessage(i)], "designer"), button("See improvement", url(PATHS.improvement(r.projectId, i.id))),
], NEWS_FOOT);
export function clientAnswered(r: RequestMail, status: "approved" | "declined", a: AnswerRecord) {
  if (status === "approved") {
    return email("cheer", `Approved: ${r.title}, ${money(r.price.cost, a.change.currency)}`, "You can start this work.", `${a.by} approved your request`, [
      p(`Approved on ${longDateTime(a.at)}. You can start this work.`), approvedBox(r, a), seeRequest(r),
    ]);
  }
  return email("calm", `Declined: ${r.title}`, "The budget and deadline stay the same.", "Your request was declined", [
    p(`${r.client} declined ${quote(r.title)} on ${longDateTime(a.at)}. The budget stays at ${money(a.change.before.budget, a.change.currency)}.`),
    ...(a.comment ? [summary("Comment", { parts: [["From your client", quote(a.comment)]] })] : []), seeRequest(r),
  ]);
}
export const clientAsked = (r: RequestMail, m: ThreadMessage) => email("idea", `Question about: ${r.title}`, m.text.slice(0, 90), `${m.name} asked a question`, [
  p(`It is about ${quote(r.title)} for ${r.project}.`), thread([m], "designer"), seeRequest(r, "Reply"),
]);
export const noAnswerYet = (r: RequestMail, sentAt: LocalTime) => email("wait", `No answer yet: ${r.title}`, "You can send it again.", `No answer for ${DAYS_BEFORE_REMINDER} days`, [
  p(`You sent ${quote(r.title)} to ${r.client} on ${longDate(sentAt)}. You can send it again, or withdraw it.`), seeRequest(r),
], NEWS_FOOT);

/* EML-06 */
export type Receipt = { amount: number; currency: string; number: string; url: string; from: LocalTime; to: LocalTime; card: string | null };
const plans = () => url(PATHS.plans);
export const receipt = (r: Receipt, business: string) => email("done", `Your ${NAME} receipt`, `Paid plan, ${longDate(r.from)}.`, "Thank you, your payment went through", [
  p(`Paid plan from ${longDate(r.from)} to ${longDate(r.to)}.`),
  facts([["Amount", money(r.amount, r.currency)], ...(r.card ? [["Card", r.card] as [string, string]] : []), ["Receipt number", r.number], ["Billed to", business]]),
  button("Download receipt", r.url, { quiet: true }),
]);
export const paymentFailed = (payBy: LocalTime, retryAt: LocalTime | null) => email("oops", "Your payment did not go through", `Update your card by ${longDate(payBy)}.`, "Your payment did not go through", [
  p(`${retryAt ? `We will try your card again on ${longDate(retryAt)}. ` : ""}If it still does not work by ${longDate(payBy)}, your paid plan ends. Your projects are kept.`), button("Update card", plans()),
]);
export const planCancelled = (endsAt: LocalTime) => email("bye", `Your paid plan ends on ${longDate(endsAt)}`, "You will not be charged again.", "You cancelled your paid plan", [
  p(`It keeps working until ${longDate(endsAt)}. After that you choose one project to stay active, and the others become read-only. Nothing is deleted.`), button("Keep the paid plan", plans(), { quiet: true }),
]);
export const backOnFree = (endedAt: LocalTime) => email("limit", "You are on the free plan", "Choose the project to keep active.", "You are on the free plan", [
  p(`Your paid plan ended on ${longDate(endedAt)}. Choose one project to stay active. The others are read-only until you upgrade, or close or delete projects.`), button("Choose a project", url(PATHS.dashboard)),
]);

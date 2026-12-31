/** A calendar date as YYYY-MM-DD, with no time and no time zone. */
export type DateText = string;

export type Status = "included" | "pending" | "approved" | "declined" | "withdrawn";

export type Project = {
  id: string;
  name: string;
  client: string;
  agreedBudget: number;
  agreedDeadline: DateText;
  revisionLimit: number;
  revisionsUsed: number;
  hourlyRate: number;
  deliverables: string[];
  exclusions: string[];
};

export type ChangeRequest = {
  id: string;
  projectId: string;
  title: string;
  clientMessage: string;
  receivedOn: DateText;
  scope: "in" | "out";
  reason: string;
  isRevision: boolean;
  hours: number | null;
  cost: number;
  extraDays: number;
  status: Status;
  sentOn: DateText | null;
  answeredOn: DateText | null;
  answeredBy: string | null;
  clientComment: string | null;
  budgetBefore: number | null;
  budgetAfter: number | null;
  deadlineBefore: DateText | null;
  deadlineAfter: DateText | null;
};

export type Totals = { budget: number; deadline: DateText };
export type Change = { before: Totals; after: Totals };
export type Data = { projects: Project[]; requests: ChangeRequest[] };

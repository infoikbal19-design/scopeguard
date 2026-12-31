/** A calendar date as YYYY-MM-DD, with no time and no time zone. */
export type DateText = string;
/** A moment as YYYY-MM-DDTHH:MM, already in the reader's time zone. */
export type LocalTime = string;
export type Currency = string;

export type Totals = { budget: number; deadline: DateText };
export type Change = { before: Totals; after: Totals; currency: Currency };
export type Price = { cost: number; extraDays: number };

export type Status = "draft" | "included" | "pending" | "approved" | "declined" | "withdrawn";
export type Mark = "question" | "answer" | "undelivered";
export type ProjectState = "active" | "closed" | "readonly";

export type Agreement = { deliverables: string[]; exclusions: string[]; revisionLimit: number };

export type Project = Agreement & {
  id: string;
  name: string;
  client: string;
  clientEmail: string;
  currency: Currency;
  agreedBudget: number;
  agreedDeadline: DateText;
  hourlyRate: number;
  state: ProjectState;
  closedAt: LocalTime | null;
  /** When the first request was sent or included. The agreement is locked from then on. */
  lockedOn: LocalTime | null;
  /** The client portal, for the whole project. */
  portal: string;
};

export type ThreadMessage = { id: string; from: "client" | "designer"; name: string; text: string; at: LocalTime };

/** How the request reached the client. */
export type Delivery = {
  by: "email" | "link";
  sentAt: LocalTime;
  /** Set when the email was sent again. */
  resentAt: LocalTime | null;
  state: "sent" | "delivered" | "failed";
  stateAt: LocalTime | null;
};

/** What the client saw and said. Kept for good once the request is answered. */
export type AnswerRecord = { at: LocalTime; by: string | null; comment: string | null; change: Change };

export type ChangeRequest = Price & {
  id: string;
  projectId: string;
  status: Status;
  title: string;
  clientMessage: string;
  reason: string;
  scope: "in" | "out";
  receivedOn: DateText;
  hours: number | null;
  savedAt: LocalTime;
  /** The improvement that this request answers. */
  improvementId: string | null;
  delivery: Delivery | null;
  answer: AnswerRecord | null;
  withdrawnAt: LocalTime | null;
  /** No answer for three days. */
  late: boolean;
  mark: Mark | null;
  messages: ThreadMessage[];
};

/** What a client suggested. Its status is its own until a request answers it. Then the request's status counts. */
export type Improvement = { id: string; name: string; text: string; at: LocalTime; status: "new" | "open" | "replied" | Status; reply: ThreadMessage | null; requestId: string | null };

/** The last thing a client did, for the message that stops a deletion. */
export type ClientNews = { kind: "answer" | "question" | "improvement"; id: string; name: string };

/** Errors by field name. */
export type Errors<T> = Partial<Record<keyof T & string, string>>;

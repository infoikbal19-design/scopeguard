"use client";

import type { ReactNode } from "react";
import { saveBusinessAction } from "@/app/actions/account";
import { useForm } from "@/hooks/use-form";
import { PATHS } from "@/lib/site";
import { CURRENCIES, currencySign } from "@/lib/text";
import { validateBusiness, type BusinessForm as Values } from "@/lib/validation";
import { AuthPage } from "./page-shell";
import { Button } from "./ui/button";
import { Field, Select } from "./ui/field";
import { Problem, type Message } from "./ui/inline-message";

const currencies = Object.fromEntries(Object.entries(CURRENCIES).map(([code, name]) => [code, `${name} (${code})`]));

type Props = { initial: Values; help?: Partial<Record<keyof Values, string>>; button: string; failed: Omit<Message, "tone">; onSaved: () => void; children?: ReactNode; /** The button is as wide as the fields. */ wide?: boolean };

/** The first setup and the Account page ask for the same three things. */
export function BusinessForm({ initial, help, button, failed, onSaved, children, wide }: Props) {
  const f = useForm({ id: "business", initial, validate: validateBusiness, action: saveBusinessAction, onOk: onSaved });
  return (
    <form {...f.form} className="flex flex-col gap-4">
      <Field label="Business name" autoComplete="organization" help={help?.businessName} {...f.field("businessName")} />
      <Select label="Currency" options={currencies} help={help?.currency} {...f.field("currency")} />
      <Field label="Usual hourly rate" inputMode="decimal" prefix={currencySign(f.values.currency)} suffix="an hour" help={help?.hourlyRate} {...f.field("hourlyRate")} />
      <Problem problem={f.problem} messages={{ failed }} />
      {!f.problem && !f.busy && children}
      <Button type="submit" busy={f.busy && "Saving…"} className={wide ? undefined : "md:w-fit"}>{button}</Button>
    </form>
  );
}

export function Welcome({ currency }: { currency: string }) {
  return (
    <AuthPage scene="add" title="Set up your business" text="You can change this later in Account.">
      <BusinessForm
        wide
        initial={{ businessName: "", currency, hourlyRate: "" }}
        help={{ businessName: "Clients see this name on requests and emails.", currency: "Used for new projects.", hourlyRate: "Fills in the rate on new projects. Clients never see it." }}
        button="Start with the free plan"
        failed={{ title: "We could not save this", text: "Your details are still here. Try again." }}
        onSaved={() => location.assign(PATHS.dashboard)}
      />
    </AuthPage>
  );
}

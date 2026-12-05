"use client";

import { useActionState } from "react";
import { LINE_FIELDS, ONLY_PROMPT } from "@/lib/copy";
import type { FormState, PersonOption } from "@/lib/types";
import { saveSight } from "@/server/sight-actions";

const empty: FormState = { error: "" };

export function SightForm({
  desk,
  today,
  people,
  sight,
}: {
  desk: "own" | "admin";
  today: string;
  people?: PersonOption[];
  sight?: {
    id: string;
    userId: string;
    seenOn: string;
    one: string;
    two: string;
    three: string;
    four: string;
    five: string;
  };
}) {
  const [state, action, pending] = useActionState(saveSight, empty);
  const values: Record<string, string> = {
    one: sight?.one || "",
    two: sight?.two || "",
    three: sight?.three || "",
    four: sight?.four || "",
    five: sight?.five || "",
  };
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <input type="hidden" name="desk" value={desk} />
      {sight ? <input type="hidden" name="id" value={sight.id} /> : null}
      {desk === "admin" && people ? (
        <label>
          Person
          <select name="userId" defaultValue={sight?.userId || people[0]?.id || ""} required>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {person.email}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label>
        Date
        <input name="seenOn" type="date" defaultValue={sight?.seenOn || today} required />
      </label>
      <p className="lede">{ONLY_PROMPT}</p>
      {LINE_FIELDS.map((line) => (
        <label key={line.key}>
          {line.label}
          <input className="ruled-line" name={line.key} defaultValue={values[line.key]} maxLength={240} autoComplete="off" />
        </label>
      ))}
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving" : "File the list"}
      </button>
    </form>
  );
}

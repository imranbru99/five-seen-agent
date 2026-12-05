"use client";

import { useActionState } from "react";
import { savePassword, saveProfile } from "@/server/account-actions";
import { login, register } from "@/server/auth-actions";
import { sendMessage } from "@/server/contact-actions";
import type { FormState } from "@/lib/types";

const empty: FormState = { error: "" };

function Pending({ pending, label }: { pending: boolean; label: string }) {
  return (
    <button className="btn btn-ink" type="submit" disabled={pending}>
      {pending ? "Saving" : label}
    </button>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, empty);
  return (
    <form action={action} className="fields">
      <input type="hidden" name="next" value={next} />
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <Pending pending={pending} label="Sign in" />
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} />
      </label>
      <Pending pending={pending} label="Open a desk" />
    </form>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <div className="inline-fields">
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label>
        Subject
        <input name="subject" required />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={8} />
      </label>
      <Pending pending={pending} label="Send the note" />
    </form>
  );
}

export function ProfileForm({ name, email, phone, address }: { name: string; email: string; phone: string; address: string }) {
  const [state, action, pending] = useActionState(saveProfile, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Name
        <input name="name" defaultValue={name} required />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={email} required />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={phone} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={address} />
      </label>
      <Pending pending={pending} label="Save profile" />
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(savePassword, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      <label>
        Current password
        <input name="current" type="password" autoComplete="current-password" required />
      </label>
      <label>
        New password
        <input name="next" type="password" autoComplete="new-password" required minLength={8} />
      </label>
      <Pending pending={pending} label="Change password" />
    </form>
  );
}

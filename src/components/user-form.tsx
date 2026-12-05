"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/types";
import { saveUser } from "@/server/admin-actions";

const empty: FormState = { error: "" };

export function UserForm({
  roles,
  canEditRole,
  user,
}: {
  roles: { id: string; name: string }[];
  canEditRole: boolean;
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnSeen: boolean;
  };
}) {
  const [state, action, pending] = useActionState(saveUser, empty);
  return (
    <form action={action} className="fields">
      {state.error ? <p className="note-bad">{state.error}</p> : null}
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label>
        Name
        <input name="name" defaultValue={user?.name || ""} required />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={user?.email || ""} required />
      </label>
      <div className="inline-fields">
        <label>
          Phone
          <input name="phone" defaultValue={user?.phone || ""} />
        </label>
        <label>
          Address
          <input name="address" defaultValue={user?.address || ""} />
        </label>
      </div>
      <label>
        Role
        <select
          name="roleId"
          defaultValue={user?.roleId || roles.find((role) => role.name === "USER")?.id || roles[0]?.id}
          disabled={!canEditRole}
        >
          {roles.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>
      </label>
      {!canEditRole ? <input type="hidden" name="roleId" value={user?.roleId || roles.find((role) => role.name === "USER")?.id || ""} /> : null}
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={user ? user.active : true} />
        Active account
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnSeen" defaultChecked={user ? user.notifyOnSeen : true} />
        Notify when FIVE_SEEN files a sentence
      </label>
      <label>
        {user ? "Replacement password" : "Password"}
        <input name="password" type="password" autoComplete="new-password" minLength={user ? undefined : 8} />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving" : user ? "Save account" : "Create account"}
      </button>
    </form>
  );
}

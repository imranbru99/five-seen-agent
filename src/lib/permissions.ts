export const PERMISSIONS = [
  {
    key: "sights.read.own",
    name: "Read own lists",
    description: "View the signed-in person's five lines and the sentence FIVE_SEEN filed.",
  },
  {
    key: "sights.write.own",
    name: "Edit own lists",
    description: "Add, update, and remove the signed-in person's lists.",
  },
  {
    key: "sights.read.all",
    name: "Read every desk",
    description: "View lists for every person on this install.",
  },
  {
    key: "sights.write.all",
    name: "Edit every desk",
    description: "Add, update, and remove lists for any person.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names and contact details. Role changes stay with admins.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its lists. Admins only, enforced in the server action.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only, enforced in the server action.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the FIVE_SEEN queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due FIVE_SEEN jobs and enqueue a list.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change desk settings, including the seenEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the notes",
    description: "Publish and edit public notes about the five ruled lines.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, room notes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.sights",
    name: "Export every desk",
    description: "Download a CSV of lists for every person.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View notes sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["sights.read.own", "sights.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}

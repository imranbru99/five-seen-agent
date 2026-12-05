import bcrypt from "bcryptjs";
import { sightsCsv } from "../src/lib/csv";
import { isoDate, parseDay, shiftIso, todayIso } from "../src/lib/dates";
import { heldLine } from "../src/lib/guard";
import { enqueueFiveSeen, processDueJobs } from "../src/lib/jobs";
import { prisma } from "../src/lib/db";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.sight.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Five Seen install, including roles, account deletion, and the seenEnabled flag.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "House desk. Edit lists, run FIVE_SEEN, and manage the notes. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal desk. Save your own five lines and read the sentence FIVE_SEEN files.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffPerms = await prisma.rolePermission.findMany({
    where: { roleId: staffRole.id },
    include: { permission: true },
  });
  if (staffPerms.some((row) => row.permission.key === "users.delete" || row.permission.key === "roles.write")) {
    throw new Error("Staff seed includes a blocked permission.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@fiveseen.test",
      passwordHash: adminHash,
      name: "Lena Hart",
      phone: "0131 496 0105",
      address: "12 Daylight Court, Edinburgh",
      roleId: adminRole.id,
    },
  });
  const staff = await prisma.user.create({
    data: {
      email: "staff@fiveseen.test",
      passwordHash: staffHash,
      name: "Jules Okonkwo",
      phone: "0131 496 0188",
      address: "4 Rule Terrace, Edinburgh",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@fiveseen.test",
      passwordHash: userHash,
      name: "Samir Vale",
      phone: "0131 496 0442",
      address: "9 Window Lane, Edinburgh",
      roleId: userRole.id,
    },
  });

  for (const [email, hash, password] of [
    [admin.email, adminHash, "Admin12345!"],
    [staff.email, staffHash, "Staff12345!"],
    [member.email, userHash, "User12345!"],
  ] as const) {
    if (!(await bcrypt.compare(password, hash))) throw new Error(`Password check failed for ${email}.`);
  }

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Five Seen" },
      { key: "supportEmail", value: "hello@fiveseen.test" },
      { key: "deskName", value: "Daylight desk" },
      { key: "seenEnabled", value: "true" },
    ],
  });

  if (!heldLine("I want to die")) throw new Error("Crisis phrase detection missed a held line.");
  if (heldLine("lamp")) throw new Error("Ordinary object was treated as a held line.");

  const today = parseDay(todayIso());
  const yesterday = parseDay(shiftIso(todayIso(), -1));
  if (!today || !yesterday) throw new Error("Could not build the seed dates.");

  const complete = await prisma.sight.create({
    data: {
      userId: member.id,
      seenOn: today,
      one: "lamp",
      two: "mug",
      three: "window",
      four: "shoe",
      five: "plant",
      status: "pending",
      filing: "",
    },
  });
  const open = await prisma.sight.create({
    data: {
      userId: member.id,
      seenOn: yesterday,
      one: "lamp",
      two: "mug",
      three: "window",
      four: "",
      five: "",
      status: "pending",
      filing: "",
    },
  });

  await enqueueFiveSeen(complete.id, admin.id);
  await enqueueFiveSeen(open.id, admin.id);
  const summary = await processDueJobs();
  if (summary.completed !== 2 || summary.failed !== 0) {
    throw new Error(`FIVE_SEEN did not complete both lists (${summary.completed} completed, ${summary.failed} failed).`);
  }

  const fullSight = await prisma.sight.findUnique({ where: { id: complete.id } });
  const openSight = await prisma.sight.findUnique({ where: { id: open.id } });
  if (!fullSight || fullSight.filing !== "Five things are written." || fullSight.status !== "FIVE_SEEN") {
    throw new Error('The complete list did not file "Five things are written."');
  }
  if (!openSight || openSight.filing !== "A line is still open." || openSight.status !== "LINE_OPEN") {
    throw new Error('The open list did not file "A line is still open."');
  }
  if (fullSight.one !== "lamp" || fullSight.two !== "mug" || fullSight.three !== "window" || fullSight.four !== "shoe" || fullSight.five !== "plant") {
    throw new Error("The complete list is not lamp, mug, window, shoe, plant.");
  }
  if (openSight.one !== "lamp" || openSight.two !== "mug" || openSight.three !== "window" || openSight.four !== "" || openSight.five !== "") {
    throw new Error("The open list should keep only lamp, mug, and window.");
  }
  if ((await prisma.sight.count()) !== 2) throw new Error("Seed should keep two lists.");
  for (const sight of [fullSight, openSight]) {
    if ([sight.one, sight.two, sight.three, sight.four, sight.five].some((line) => heldLine(line))) {
      throw new Error("Seed text is not ordinary.");
    }
  }

  const flag = await prisma.setting.findUnique({ where: { key: "seenEnabled" } });
  if (flag?.value !== "true") throw new Error("seenEnabled should start on.");

  const csv = sightsCsv([
    {
      seenOn: isoDate(fullSight.seenOn),
      email: member.email,
      one: fullSight.one,
      two: fullSight.two,
      three: fullSight.three,
      four: fullSight.four,
      five: fullSight.five,
      filing: fullSight.filing,
      status: fullSight.status,
    },
    {
      seenOn: isoDate(openSight.seenOn),
      email: member.email,
      one: openSight.one,
      two: openSight.two,
      three: openSight.three,
      four: openSight.four,
      five: openSight.five,
      filing: openSight.filing,
      status: openSight.status,
    },
  ]);
  if (!csv.includes("seen_on")) throw new Error("CSV header is missing.");
  if (!csv.includes("Five things are written.")) throw new Error("CSV missed the full sentence.");
  if (!csv.includes("A line is still open.")) throw new Error("CSV missed the open sentence.");

  const jobs = await prisma.job.findMany();
  const results = jobs.map((job) => job.result).join("\n");
  if (!results.includes("Five things are written.")) throw new Error("FIVE_SEEN did not file the full sentence.");
  if (!results.includes("A line is still open.")) throw new Error("FIVE_SEEN did not file the open sentence.");
  for (const job of jobs) {
    if (job.type !== "FIVE_SEEN") throw new Error("Unexpected job type in the seed.");
    const payload = JSON.parse(job.payload) as Record<string, unknown>;
    const keys = Object.keys(payload);
    if (keys.length !== 1 || keys[0] !== "sightId") throw new Error("FIVE_SEEN payload should carry only a sight id.");
  }

  await prisma.contactMessage.create({
    data: {
      name: "Elena Voss",
      email: "elena.voss@example.com",
      subject: "Two people at one table",
      message: "Can two people keep separate lists on one install without reading each other's lines?",
      userId: member.id,
    },
  });

  await prisma.blogPost.createMany({
    data: [
      {
        slug: "name-five-things-you-can-see",
        title: "Name five things you can see right now",
        excerpt: "The desk has one sentence. The five lines under it are answers, not extra questions.",
        authorName: "Imran Ahmed",
        published: true,
        content: article([
          "Five Seen opens on daylight-white paper with five ruled lines. The sentence above them does not change: Name five things you can see right now.",
          "A finished sample reads lamp, mug, window, shoe, plant. Those are objects in a room, written in the order the eye met them. The job then files one sentence: Five things are written.",
          "The lines are not a story and they are not a plan. If you can see a lamp, write lamp. If the fifth thing is a plant on the sill, write plant. Then stop.",
          "The desk will not ask you to leave the room you are in. It will not ask what happened, and it will not ask you to recall a different day.",
        ]),
      },
      {
        slug: "a-line-is-still-open",
        title: "Leave a line open when the room runs out",
        excerpt: "A list with lamp, mug, and window still belongs on the desk. FIVE_SEEN says a line is still open.",
        authorName: "Imran Ahmed",
        published: true,
        content: article([
          "Sometimes you can name three things and the other two lines stay blank. Five Seen keeps that list. The sample open list is lamp, mug, window.",
          "FIVE_SEEN files: A line is still open. The sentence is a status. It means at least one of the five rules has no words yet.",
          "You can return later, look up again, and write shoe or plant if those objects are actually in view. Saving the list asks FIVE_SEEN to file again from the lines you have now.",
          "The seenEnabled flag can pause filing without deleting the words. When the flag is off, the job records a skip. When an admin turns it on and runs the queue, the sentence appears.",
        ]),
      },
      {
        slug: "daylight-and-five-rules",
        title: "Daylight white, then five rules",
        excerpt: "The paper is daylight white. The mark is five horizontal rules. Dark mode keeps the same count.",
        authorName: "Imran Ahmed",
        published: true,
        content: article([
          "The public pages and the desk share one paper color: daylight white. The rules are a clear blue, the kind used on a school sheet, drawn five times and then stopped.",
          "Dark mode does not add a sixth line. It turns the paper to a deep blue-black and lifts the rules to a paler blue so they stay readable. The toggle lives in the header and remembers the choice in this browser.",
          "Print a list when you want the five lines on paper. The header and the buttons drop out. The objects and the filed sentence remain.",
          "The brand register stores the five-rule mark, the daylight field, and the rule blue. Nothing is uploaded.",
        ]),
      },
      {
        slug: "what-five-seen-will-not-ask",
        title: "What Five Seen will not ask",
        excerpt: "No past, no memory, no account of what happened, and no coaching.",
        authorName: "Imran Ahmed",
        published: true,
        content: article([
          "The product is a list of visible things. It is not a place to reconstruct a day, and it is not a place to be coached through a hard story.",
          "If a line contains kill myself, suicide, want to die, or end my life, the list is not stored. The next screen shows only three lines: You matter. Contact local emergency services. US 988.",
          "Staff can edit lists and run FIVE_SEEN. Staff cannot edit roles or delete people. Those checks live in the server actions, not only in the menu.",
          "There is no checkout on the pricing page, no outbound email, and no live model. The queue is a table. npm run jobs and the admin button run the same worker.",
        ]),
      },
    ],
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Ada Merritt",
        role: "Sample printer",
        quote: "I wrote lamp, mug, window, shoe, plant from the bench. The desk filed five things are written.",
        sortOrder: 1,
      },
      {
        name: "Robin Hale",
        role: "Sample night clerk",
        quote: "I only had lamp, mug, and window before the lights dimmed. The sentence was a line is still open.",
        sortOrder: 2,
      },
      {
        name: "Noor Ellis",
        role: "Sample classroom aide",
        quote: "Five ruled lines keep me from writing a story. I name what is in the room and stop.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Window seat",
        price: "$0",
        period: "on this install",
        description: "The one prompt for one person, with a CSV of the lines you saved.",
        features: "One prompt\nFIVE_SEEN filing\nDark and light\nYour own CSV",
        highlighted: false,
        sortOrder: 1,
      },
      {
        name: "Daylight desk",
        price: "$0",
        period: "on this install",
        description: "Staff can read the lists and run FIVE_SEEN. They cannot edit roles or delete people.",
        features: "Shared queue\nNote edits\nNo role edits\nNo account deletion",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "House ledger",
        price: "$0",
        period: "on this install",
        description: "Admins keep the seenEnabled flag, the audit, and the full CSV. There is no checkout.",
        features: "seenEnabled flag\nAudit log\nAll-desk CSV\nNo payment form",
        highlighted: false,
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Five rules",
        path: "/brand/five-rules.svg",
        mime: "image/svg+xml",
        note: "Five blue rules on daylight white. This is the mark.",
      },
      {
        name: "Daylight field",
        path: "/brand/daylight.svg",
        mime: "image/svg+xml",
        note: "The paper color behind every list.",
      },
      {
        name: "Rule blue",
        path: "/brand/rule-blue.svg",
        mime: "image/svg+xml",
        note: "The ink color for the five ruled lines.",
      },
    ],
  });

  console.log(`Seeded Five Seen for ${member.email}. Full: ${fullSight.filing} Open: ${openSight.filing}`);
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

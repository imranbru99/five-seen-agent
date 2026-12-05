import Link from "next/link";
import { SkipLink, RuleMark } from "@/components/bits";
import { ThemeToggle } from "@/components/theme-toggle";
import { adminNav, deskNav, navCurrent, siteNav } from "@/lib/copy";
import type { SessionUser } from "@/lib/types";
import { logout } from "@/server/auth-actions";

export function SiteHeader({ user }: { user: SessionUser | null }) {
  return (
    <header className="rail">
      <div className="rail-inner">
        <Link href="/" className="brand">
          <RuleMark />
          <span>Five Seen</span>
        </Link>
        <nav className="nav-row" aria-label="Public">
          {siteNav.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <ThemeToggle />
          {user ? (
            <Link className="btn btn-ink" href={user.role === "USER" ? "/dashboard" : "/admin"}>
              Desk
            </Link>
          ) : (
            <Link className="btn btn-ink" href="/login">
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter({ supportEmail }: { supportEmail: string }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <RuleMark />
        <p>Five Seen keeps one prompt and five ruled lines, then files one sentence.</p>
        <nav aria-label="Footer">
          <Link href="/about">About</Link>
          <Link href="/prompt">The prompt</Link>
          <Link href="/features">Features</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/boundaries">Boundaries</Link>
          <Link href="/accessibility">Accessibility</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/contact">Contact</Link>
          <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
        </nav>
      </div>
    </footer>
  );
}

export function SiteFrame({ user, supportEmail, children }: { user: SessionUser | null; supportEmail: string; children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <SiteHeader user={user} />
      <main id="main">{children}</main>
      <SiteFooter supportEmail={supportEmail} />
    </>
  );
}

function LinkRow({ path, links }: { path: string; links: readonly (readonly [string, string])[] }) {
  return (
    <nav className="subnav" aria-label="Section">
      {links.map(([href, label]) => (
        <Link key={href} href={href} aria-current={navCurrent(path, href) ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}

export function DeskFrame({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <header className="rail">
        <div className="rail-inner">
          <Link href="/dashboard" className="brand">
            <RuleMark />
            <span>Five Seen</span>
          </Link>
          <nav className="nav-row" aria-label="Account">
            <span className="fine">{user.name}</span>
            <ThemeToggle />
            {user.role !== "USER" ? (
              <Link className="btn btn-line" href="/admin">
                Admin
              </Link>
            ) : null}
            <Link className="btn btn-ghost" href="/">
              Site
            </Link>
            <form action={logout}>
              <button className="btn btn-ghost" type="submit">
                Sign out
              </button>
            </form>
          </nav>
        </div>
        <LinkRow path={path} links={deskNav} />
      </header>
      <main id="main">{children}</main>
    </>
  );
}

export function AdminFrame({ user, path, children }: { user: SessionUser; path: string; children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <header className="rail">
        <div className="rail-inner">
          <Link href="/admin" className="brand">
            <RuleMark />
            <span>Five Seen desk</span>
          </Link>
          <nav className="nav-row" aria-label="Admin account">
            <span className="fine">
              {user.name} · {user.role}
            </span>
            <ThemeToggle />
            <Link className="btn btn-line" href="/dashboard">
              My lists
            </Link>
            <form action={logout}>
              <button className="btn btn-ghost" type="submit">
                Sign out
              </button>
            </form>
          </nav>
        </div>
        <LinkRow path={path} links={adminNav} />
      </header>
      <main id="main">{children}</main>
    </>
  );
}

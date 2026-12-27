import Link from "next/link"

export function PersonalHeader() {
  return (
    <header className="personal-header">
      <div className="personal-container personal-header-inner">
        <Link href="/" className="personal-logo" aria-label="Anthony Max home">
          aanthonymax<span>.</span>
        </Link>
        <p className="site-tagline">SE • TW • Fetch API enjoyer</p>
      </div>
      <div className="navigation-bar">
        <nav className="personal-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/#about">About</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/collaborations">Collaborations</Link>
        </nav>
      </div>
    </header>
  )
}

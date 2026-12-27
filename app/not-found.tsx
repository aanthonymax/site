import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <main className="personal-page not-found-page">
      <div className="personal-container">
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1>This page isn&apos;t here.</h1>
        <Link className="text-link" href="/">
          <ArrowLeft size={16} /> Back to aanthonymax
        </Link>
      </div>
    </main>
  )
}

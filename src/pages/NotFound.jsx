import { Link } from 'react-router-dom'
export default function NotFound() {
  return <section className="wrap py-28"><h1 className="mb-6 text-6xl">Page not found</h1><Link className="btn" to="/">Go to the home page</Link></section>
}

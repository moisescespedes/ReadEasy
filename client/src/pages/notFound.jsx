import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="section container">
      <h1>Page not found</h1>
      <p><Link to="/">Back to home</Link></p>
    </section>
  )
}

export default NotFound

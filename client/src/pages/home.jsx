import { useEffect, useState } from 'react'
import { api } from '../api/client'
import './home.css'

function Home() {
  // 'checking' | 'ok' | 'down' — confirms the client can reach Flask.
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    api.get('/health')
      .then(() => setApiStatus('ok'))
      .catch(() => setApiStatus('down'))
  }, [])

  return (
    <section className="home">
      <h1>ReadEasy</h1>
      <p className={`api-status api-status--${apiStatus}`}>
        API: {apiStatus}
      </p>
    </section>
  )
}

export default Home

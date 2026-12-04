import Feed from '../components/home/Feed'
import Recommendations from '../components/home/Recommendations'
import './home.css'

function Home() {
  return (
    <div className="container home">
      <div className="home__feed"><Feed /></div>
      <aside className="home__sidebar"><Recommendations /></aside>
    </div>
  )
}

export default Home

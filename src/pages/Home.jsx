import Shell from '../Shell'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import About from '../components/About'
import Team from '../components/Team'
import Capabilities from '../components/Capabilities'
import Showcase from '../components/Showcase'
import Aparelhos from '../components/Aparelhos'
import Projects from '../components/Projects'
import Process from '../components/Process'
import Contact from '../components/Contact'
import Find from '../components/Find'

export default function Home() {
  return (
    <Shell page="home" intro>
      {(ready) => (
        <>
          <Hero ready={ready} />
          <Marquee />
          <About more />
          <Team />
          <Capabilities more />
          <Showcase more />
          <Aparelhos />
          <Projects />
          <Process />
          <Contact />
          <Find />
        </>
      )}
    </Shell>
  )
}

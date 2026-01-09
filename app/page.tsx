import { Hero, Projects, Skills, About, Connect, Footer } from "../components";

export default async function Home() {
  return (
    <div className="fade-in">
      <Hero />
      <About section={1}/>
      <Skills section={2}/>
      <Projects section={3}/>
      <Connect section={4}/>
      <Footer/>
    </div>
  );
}

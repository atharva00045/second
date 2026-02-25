import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Video from './components/Video';
import LogoMarquee from './components/Logo';
import Middle from './components/Middle';
import Midd2 from './components/Midd2';
import Midd3 from './components/Midd3';
import Midd22 from './components/Midd22';
import Midd4 from './components/Midd4';



function App() {
  return (
    <>
      <div className="App">
        <div className='nav'>
          <i class="fa-brands fa-square-facebook"></i>
          <i class="fa-brands fa-youtube"></i>
          <i class="fa-brands fa-instagram"></i>
          <i class="fa-brands fa-linkedin"></i>
        </div>

        <div className='App1'>
          <div >
            <i class="fa-solid fa-phone"></i>
            +92915345423
          </div>
          <div>
            <i class="fa-solid fa-envelope"></i>
            info@baapcompany.com
          </div>
        </div>

      </div>
      <Navbar />
      <Video />
      <LogoMarquee />
      <Middle />
      <Midd2 bio="bio2.webp" />

      <Midd22 />

      <div className='props'>
        <Midd3 logo="fa-brands fa-staylinked"
          heading="Enterprise Software  Engineering"
          para="Designing scalable, secure, and performance-driven software systems aligned with enterprise infrastructure needs."

        />
        <Midd3 logo="fa-brands fa-staylinked"
          heading="AI & Automation Systems"
          para="Building predictive models, intelligent workflows, and data-driven automation engines for operational efficiency.."

        />
        <Midd3 logo="fa-brands fa-staylinked"
          heading="Digital Growth Infrastructure"
          para="Structured SEO, content architecture, and performance analytics systems that support scalable digital expansion.."

        />

      </div>
      {/* second  */}

      <div className='props1'>
        <Midd3  className='P1' logo="fa-brands fa-staylinked"
          heading="Advanced Data Intelligence"
          para="Transforming raw inter data into actionable insights through dashboards, analytics frameworks, and reporting systems.."

        />
        <Midd3 logo="fa-brands fa-staylinked"
          heading="Technical Talent Development"
          para="Building industry-ready professionals through practical engineering training and applied technology programs."

        />
        <Midd3 logo="fa-brands fa-staylinked"
          heading="Digital Inclusion & Rural Innovation"
          para="Enabling technology adoption across emerging ecosystems through scalable digital platforms and innovation initiatives"

        />
      </div>

       <Midd4 h2="Competitive Advantage"
          h1="Why Enterprises Choose Us"
        />

       
    </>

  );

}

export default App;

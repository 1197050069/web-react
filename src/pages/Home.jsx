import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import Tutors from "../components/Tutors"
import Partner from "../components/Partner"
import Contact from "../components/Contact"

import {homeSection} from "../components/data/HomeSection"
import { coursesSection } from "../components/data/CoursesSection"
import { tutorsSection, tutorsList } from "../components/data/TutorsSection"
import { partnersSection, partnerList } from "../components/data/PartnerSection"
import { contactSection } from "../components/data/ContactSection"
import parse from 'html-react-parser'
import '../styles/Home.css'



function Home() { 
  return (
    <>
      <Navbar />

      <div className="wrapper">
        
        <section id="home">
          <img src={homeSection.image}/>

          <div className="kolom">
            {parse(homeSection.content)}
          </div>
        </section>
        
         <section id="courses">
            <div className="kolom">
                {parse(coursesSection.content)}
            </div>
            <img src={coursesSection.image}/>
        </section>
        
        <section id="tutors">
            <div className="tengah">
                <div className="kolom">
                    {parse(tutorsSection.content)}
                </div>
                <Tutors tutorsList={tutorsList}/>
                </div>
        </section>
            <section id="partners">
            <div className="tengah">
                <div className="kolom">
                    {parse(partnersSection.content)}
                </div>
                <Partner partnerList={partnerList}/>
                </div>
                </section>
      </div>
       <Contact contactSection={contactSection}/>     
      <Footer />
    </>
  )
}

export default Home

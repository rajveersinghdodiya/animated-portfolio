import React from 'react'
import Card from '../Card/Card'
import animated from "../../assets/animated.png"
import editor from "../../assets/editor.png"
import ise from "../../assets/ise.png"
import va from "../../assets/va.png"
import nerolac from "../../assets/nerolac.png"
import "./Projects.css"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
gsap.registerPlugin(ScrollTrigger)

function Projects() {

  useGSAP(()=>{
    gsap.from("#para",{
      y:100,
      duration:1,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:"#para",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%",
      },
    });

        gsap.from(".slider",{
      y:100,
      duration:2,
      opacity:0,
      stagger:1,
      scrollTrigger:{
        trigger:".slider",
        scroll:"body",
        scrub:2,
        start:"top 80%",
        end:"top 30%",
      },
    });

    });

  return (
    <div id="projects">
        <h1 id="para">1+ YEARS EXPERIENCED IN PROJECTS</h1>
      
       <div className="slider">
        <Card title="ANIMATED PORTFOLIO" image={animated}/>
        <Card title="OWN CODE EDITOR" image={editor}/>
        <Card title="IMAGE SEARCH ENGINE" image={ise}/>
        <Card title="VIRTUAL ASSISTANT" image={va}/>
        <Card title="NEROLAC CLONE" image={nerolac}/>
       </div>

    </div>
  )
}

export default Projects
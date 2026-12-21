import { annotate } from 'rough-notation'
import Footer from '../components/Footer'

import heroImg from '../assets/hero.jpg'
import './HomePage.css'

import { useEffect, useRef } from 'react'
import type { RoughAnnotation } from 'rough-notation/lib/model'

import { FaArrowRightLong } from 'react-icons/fa6'

function HomePage() {
  const experienceRef = useRef<HTMLHeadingElement>(null)
  const projectsRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!experienceRef.current || !projectsRef.current) return

    const experienceAnnotation = annotate(experienceRef.current, {
      type: 'underline',
      color: '#fff120',
    })
    const projectsAnnotation = annotate(projectsRef.current, {
      type: 'underline',
      color: '#fff120',
    })

    const annotations = new Map<Element, RoughAnnotation>([
      [experienceRef.current, experienceAnnotation],
      [projectsRef.current, projectsAnnotation],
    ])

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            annotations.get(entry.target)?.show()
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.5,
        rootMargin: '0px 0px -60px 0px',
      }
    )

    observer.observe(experienceRef.current)
    observer.observe(projectsRef.current)

    return () => {
      observer.disconnect()
      experienceAnnotation.remove()
      projectsAnnotation.remove()
    }
  }, [])

  return (
    <div className="page">
      <section id="hero">
        <div className="hero">
          <img src={heroImg} className="image" alt="Comp programming at DCMP" />
        </div>
        <div className="profile">
          <h1 className="profile-text text-lg">Hey, I'm Renie 👋</h1>
          <p className="profile-text text-xl">Programmer</p>
        </div>
      </section>

      <section className="section">
        <div className="header">
          <h2 className="title" ref={experienceRef} id="experience">
            Experience
          </h2>
        </div>

        <div>
          <div className="experience-card">
            <h3>FIRST Robotics Competition — Bear Metal 2046</h3>
            <p className="experience-role">Programming Lead</p>
            <p className="experience-meta">
              September 2025 - Present · Maple Valley, WA
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="header">
          <h2 className="title" ref={projectsRef} id="projects">
            Projects 🤔
          </h2>
        </div>

        <div className="project-cards-container">
          <div className="project-card">
            Project!
            <div className="view-code-container">
              <p>View code</p>
              <FaArrowRightLong />
            </div>
          </div>
          <div className="project-card">Another project!!</div>
          <div className="project-card">A third project!!!</div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default HomePage

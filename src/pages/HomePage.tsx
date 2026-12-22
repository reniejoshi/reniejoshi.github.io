import { annotate } from 'rough-notation'
import Footer from '../components/Footer'

import heroImg from '../assets/hero.jpg'
import typingGameImg from '../assets/projects/typing-game.png'
import './HomePage.css'

import { useEffect, useRef } from 'react'
import type { RoughAnnotation } from 'rough-notation/lib/model'

import ProfileButton from '../components/ProfileButton'
import ProjectCard from '../components/ProjectCard'

const projects = [
  {
    title: 'Project Uno',
    description: 'bla bla bla',
    image: typingGameImg,
    repoUrl: 'idk',
  },
  {
    title: 'Project Dos',
    description: 'bla bla bla',
    image: typingGameImg,
    repoUrl: 'idk',
  },
  {
    title: 'Project Tres',
    description: 'bla bla bla',
    image: typingGameImg,
    repoUrl: 'idk',
  },
]

const profileButtons = [
  {
    label: 'Email',
    link: 'mailto:reniej.2046@gmail.com',
  },
  {
    label: 'GitHub',
    link: 'https://github.com/reniejoshi',
  },
]

function HomePage() {
  const experienceRef = useRef<HTMLHeadingElement>(null)
  const projectsRef = useRef<HTMLHeadingElement>(null)
  const nameRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!experienceRef.current || !projectsRef.current || !nameRef.current)
      return

    const experienceAnnotation = annotate(experienceRef.current, {
      type: 'underline',
      color: '#fff120',
    })
    const projectsAnnotation = annotate(projectsRef.current, {
      type: 'underline',
      color: '#fff120',
    })
    const nameAnnotation = annotate(nameRef.current, {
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

    const nameTimer = setTimeout(() => {
      nameAnnotation.show()
    }, 400)

    return () => {
      clearTimeout(nameTimer)
      observer.disconnect()
      experienceAnnotation.remove()
      projectsAnnotation.remove()
      nameAnnotation.remove()
    }
  }, [])

  return (
    <div className="page">
      <section id="hero">
        <div className="hero">
          <img
            src={heroImg}
            className="image"
            alt="Girls Generation 2026 Drive Coach"
            draggable={false}
            onContextMenu={(event) => event.preventDefault()}
          />
        </div>
        <div className="profile">
          <h1 className="profile-text text-lg">
            Hey, I'm&nbsp;
            <span className="profile-name" ref={nameRef}>
              Renie
            </span>
            &nbsp;👋
          </h1>
          <p className="profile-text text-xl">
            Robotics Software Lead — FRC 2046
          </p>
          <div className="profile-buttons-container">
            {profileButtons.map((profileButton) => (
              <ProfileButton
                label={profileButton.label}
                link={profileButton.link}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="header">
          <h2 className="title" ref={experienceRef} id="experience">
            Experience
          </h2>
        </div>

        <div className="w-[80%]">
          <div className="experience-row">
            <h3 className="text-2xl">Team 2046</h3>
            <a
              href="https://tahomarobotics.org/"
              target="_blank"
              rel="noreferrer"
              className="border-b"
            >
              tahomarobotics.org
            </a>
          </div>
          <div className="experience-row mt-2">
            <p>Programming Lead</p>
            <p>September 2025 - present</p>
          </div>
          <p className="mt-3 text-left">
            I co-lead the programming subteam for my high school's&nbsp;
            <a
              href="https://www.firstinspires.org/programs/frc/"
              target="_blank"
              rel="noreferrer"
              className="border-b"
            >
              FRC robotics
            </a>
            &nbsp;team, Bear Metal. Alongside building autonomous routines and
            vision systems, I help manage our competition robot codebase, mentor
            newer programmers, and troubleshoot issues in the pits.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="header">
          <h2 className="title" ref={projectsRef} id="projects">
            Projects
          </h2>
        </div>

        <div className="project-cards-container">
          {projects.map((project) => (
            <ProjectCard
              title={project.title}
              description={project.description}
              image={project.image}
              repoUrl={project.repoUrl}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default HomePage

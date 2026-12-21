import { FaArrowRightLong } from 'react-icons/fa6'
import './ProjectCard.css'

interface ProjectCardProps {
  title: string
  description: string
  repoUrl: string
}

function ProjectCard({ title, description, repoUrl }: ProjectCardProps) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <a
        href={repoUrl}
        className="view-code-container"
        target="_blank"
        rel="noreferrer"
      >
        <p>View code</p>
        <FaArrowRightLong />
      </a>
    </div>
  )
}

export default ProjectCard

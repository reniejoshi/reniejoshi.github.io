import { FaArrowRightLong } from 'react-icons/fa6'
import './ProjectCard.css'

interface ProjectCardProps {
  title: string
  description: string
  image: string
  repoUrl: string
}

function ProjectCard({ title, description, image, repoUrl }: ProjectCardProps) {
  return (
    <div className="project-card">
      <img
        src={image}
        alt="project image"
        draggable={false}
        onContextMenu={(event) => event.preventDefault()}
      />
      <h3>{title}</h3>
      <p className="description">{description}</p>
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

import './ProfileButton.css'

interface ProfileButtonProps {
  label: string
  link: string
}

function ProfileButton({ label: label, link: link }: ProfileButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.open(link, '_blank', 'noopener,noreferrer')}
      className="profile-button"
    >
      <p>{label}</p>
    </button>
  )
}

export default ProfileButton

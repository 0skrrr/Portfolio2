import type { TeamPhotoData } from '../data'
import { useT } from '../i18n'
import './TeamPhoto.css'

type Props = {
  photo: TeamPhotoData
  text: { alt: string; heading: string; caption: string }
}

export function TeamPhoto({ photo, text }: Props) {
  const t = useT()
  const nameOf = (person: TeamPhotoData['people'][number]['id']) => (person === 'me' ? t.profile.fullName : t.education.friends[person].name)

  return (
    <figure className="team-photo case__reveal">
      <div className="team-photo__frame">
        <img src={photo.image} alt={text.alt} loading="lazy" />
        <ul className="team-photo__people" aria-label={t.caseStudy.team}>
          {photo.people.map(({ id, left, top }) => (
            <li key={id} className="team-photo__person" style={{ left: `${left}%`, top: `${top}%` }}>{nameOf(id)}</li>
          ))}
        </ul>
      </div>
      <figcaption className="team-photo__caption">
        <h3>{text.heading}</h3>
        <p>{text.caption}</p>
      </figcaption>
    </figure>
  )
}

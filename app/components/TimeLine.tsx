import type { Item } from './Itens'

interface Props {
    items: Item[]
    activitiesLabel: string
    techsLabel: string
}

export default function TimeLine({ items, activitiesLabel, techsLabel }: Props) {
    return (
        <ol className="timeline">
            {items.map(item => (
                <li className="timeline-item" key={item.title}>
                    <span className="timeline-dot" aria-hidden="true" />
                    <div className="experience-date">{item.data}</div>
                    <h3 className="experience-title">{item.title}</h3>
                    <p className="experience-role">{item.sub}</p>
                    <p className="experience-description">{item.description}</p>
                    <h4 className="activities-label">{activitiesLabel}:</h4>
                    <ul className="experience-tasks">
                        {item.tasks.map(task => <li key={task}>{task}</li>)}
                    </ul>
                    <div className="technologies">
                        <span className="technologies-label">{techsLabel}:</span>
                        <ul className="tech-list">
                            {item.techs.split(';').map(tech => tech.trim()).filter(Boolean).map(tech => (
                                <li className="tech-chip" key={tech}>{tech}</li>
                            ))}
                        </ul>
                    </div>
                </li>
            ))}
        </ol>
    )
}

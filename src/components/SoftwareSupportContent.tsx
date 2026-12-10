import {
  SOFTWARE_SUPPORT_AVAILABILITY,
  SOFTWARE_SUPPORT_CATEGORIES,
  SOFTWARE_SUPPORT_DELIVERY_LABELS,
} from "../constants/softwareSupport";
import "./SoftwareSupport.css";

type SoftwareSupportAvailabilityProps = {
  compact?: boolean;
};

export function SoftwareSupportAvailability({
  compact = false,
}: SoftwareSupportAvailabilityProps) {
  return (
    <div
      className={`software-support-availability${compact ? " software-support-availability--compact" : ""}`}
    >
      <div className="software-support-availability__hours">
        <article className="software-support-hours">
          <h3>Remote support</h3>
          <p>{SOFTWARE_SUPPORT_AVAILABILITY.remote}</p>
        </article>
        <article className="software-support-hours">
          <h3>In-person appointments</h3>
          <p>{SOFTWARE_SUPPORT_AVAILABILITY.inPerson}</p>
        </article>
      </div>
      <p className="software-support-availability__appointment">
        {SOFTWARE_SUPPORT_AVAILABILITY.appointment}
      </p>
    </div>
  );
}

export function SoftwareSupportCatalog() {
  return (
    <div className="software-support-categories">
      {SOFTWARE_SUPPORT_CATEGORIES.map((category) => (
        <details className="software-support-category" key={category.title}>
          <summary>
            <span>{category.title}</span>
            <span className="software-support-category__count">
              {category.tasks.length} tasks
            </span>
          </summary>
          <ul className="software-support-task-list" aria-label={`${category.title} tasks`}>
            {category.tasks.map((task) => (
              <li className="software-support-task" key={task.name}>
                <span>{task.name}</span>
                <span
                  className={`software-support-delivery software-support-delivery--${task.delivery}`}
                >
                  {SOFTWARE_SUPPORT_DELIVERY_LABELS[task.delivery]}
                </span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}

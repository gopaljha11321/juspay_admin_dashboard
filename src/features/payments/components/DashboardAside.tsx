export const DashboardAside = () => {
  return (
    <aside className="dashboard-aside" aria-label="Secondary information">
      <section className="panel">
        <h2 className="panel__title">Notifications</h2>
        <ul className="panel__list">
          <li>
            <div className="panel__item-label">You have a bug that needs attention</div>
            <div className="panel__item-meta">Just now</div>
          </li>
          <li>
            <div className="panel__item-label">New user registered</div>
            <div className="panel__item-meta">59 minutes ago</div>
          </li>
          <li>
            <div className="panel__item-label">You have a bug that needs attention</div>
            <div className="panel__item-meta">12 hours ago</div>
          </li>
        </ul>
      </section>

      <section className="panel">
        <h2 className="panel__title">Activities</h2>
        <ul className="panel__list">
          <li>
            <div className="panel__item-label">Released a new version</div>
            <div className="panel__item-meta">59 minutes ago</div>
          </li>
          <li>
            <div className="panel__item-label">Submitted a bug</div>
            <div className="panel__item-meta">12 hours ago</div>
          </li>
          <li>
            <div className="panel__item-label">Modified A data in Page X</div>
            <div className="panel__item-meta">Today, 11:59 AM</div>
          </li>
        </ul>
      </section>

      <section className="panel">
        <h2 className="panel__title">Contacts</h2>
        <ul className="panel__list">
          <li>
            <div className="panel__item-label">Natali Craig</div>
            <div className="panel__item-meta">Product Manager</div>
          </li>
          <li>
            <div className="panel__item-label">Drew Cano</div>
            <div className="panel__item-meta">Engineering Lead</div>
          </li>
          <li>
            <div className="panel__item-label">Orlando Diggs</div>
            <div className="panel__item-meta">Design Lead</div>
          </li>
        </ul>
      </section>
    </aside>
  );
};





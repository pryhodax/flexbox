// styles
import styles from "./Sidebar.module.scss";

const Sidebar: React.FC = () => {
  return (
    <aside className={styles.sidebar}>
      <nav>
        {[...Array(5)].map((_, idx) => (
          <a href="#">Link{idx + 1}</a>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

// styles
import styles from "./Header.module.scss";

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={styles.header__wrapper}>
        <a href="/">Company Name</a>
        <nav>
          {[...Array(3)].map((_, idx) => (
            <a href="#" key={idx}>
              Menu{idx + 1}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;

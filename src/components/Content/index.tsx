// styles
import styles from "./Content.module.scss";

const Content: React.FC = () => {
  return (
    <main className={styles.content}>
      <div className={styles.content__wrapper}>
        {[...Array(9)].map((_, idx) => (
          <div className={styles.content__item} key={idx}>
            Item №{idx + 1}
          </div>
        ))}
      </div>
    </main>
  );
};

export default Content;

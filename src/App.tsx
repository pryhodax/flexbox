// styles
import styles from "./App.module.scss";

// components
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";
import Footer from "./components/Footer";

function App() {
  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles.layout__main}>
        <Sidebar />
        <Content />
      </div>
      <Footer />
    </div>
  );
}

export default App;

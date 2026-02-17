import styles from "./App.module.css";
import ButtonContainer from "./compnents/Buttoncontainer";
import Display from "./compnents/display";

function App() {
  return (
    <>
      <div className={styles.calculator}>
        <Display></Display>
        <ButtonContainer></ButtonContainer>
      </div>
    </>
  );
}

export default App;

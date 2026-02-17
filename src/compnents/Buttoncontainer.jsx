import styles from "./Button.module.css";
const ButtonContainer = () => {
  let ButtonName = [
    "c",
    "1 ",
    " 2",
    "+ ",
    " 3",
    " 4",
    " -",
    " 5",
    " 6",
    " *",
    " 7",
    " 8",
    " /",
    " =",
    " 9",
    " 0",
    " .",
  ];
  return (
    <>
      <div className={styles.buttonContainer}>
        {ButtonName.map((buttonN) => {
          return <button className={styles.button}>{buttonN}</button>;
        })}
      </div>
    </>
  );
};
export default ButtonContainer;

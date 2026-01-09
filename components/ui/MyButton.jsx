import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";

const MyButton = ({ buttonText }) => {
  const { width } = useWindowDimensions();

  return (
    <TouchableOpacity style={styles.myButton}>
      <Text style={styles.buttonTitle}>{buttonText}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  myButton: {
    height: 50,
    width: "80%",
    borderRadius: 50,
    backgroundColor: "#e38700",
    alignItems: "center", // горизонталь
    justifyContent: "center", // вертикаль
  },
  buttonTitle: {
    color: "#fff",
    fontSize: 24,
    textTransform: "uppercase",
    textAlign: "center",
  },
});

export default MyButton;

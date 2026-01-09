import { Image, StyleSheet, TouchableOpacity } from "react-native";

const QuantityButton = ({ plus }) => {
  const icon = plus
    ? require("@/assets/images/Plus.png")
    : require("@/assets/images/Minus.png");

  const backgroundColor = plus ? "#E38700" : "#FFFFFF";

  return (
    <TouchableOpacity style={[styles.buttonContainer, { backgroundColor }]}>
      <Image source={icon} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
    // backgroundColor: { buttonColor },
    borderRadius: 10,
  },
});

export default QuantityButton;

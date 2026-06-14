import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Not Found Screen</Text>
      <Link href="/" style={styles.button}>
        Back to Home
      </Link>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  text: {
    color: "black",
    fontSize: 20,
  },

  button: {
    fontSize: 20,
    textDecorationLine: "underline",
    marginTop: 10,
    color: "blue",
  },
});
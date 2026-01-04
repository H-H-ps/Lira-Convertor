import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Platform,
} from "react-native";
import { useFonts } from "expo-font";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";
import AboutModal from "./about";

export default function App() {
  const [inputValue, setInputValue] = useState("");
  const [resultValue, setResultValue] = useState(0);
  const [mode, setMode] = useState("divide");
  const [showModal, setshowModal] = useState(false);
  const [fontsLoaded] = useFonts({
    bold: require("./assets/fonts/Cairo-Bold.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }
  const handleChange = (text) => {
    const onlyNumbers = text.replace(/[^0-9]/g, "");
    setInputValue(onlyNumbers);
  };

  const calculate = () => {
    const number = parseFloat(inputValue);

    if (isNaN(number)) {
      setResultValue(0);
      return;
    }

    if (mode === "divide") {
      setResultValue(number / 100);
    } else {
      setResultValue(number * 100);
    }
  };

  const toggleMode = () => {
    setMode((prev) => (prev === "divide" ? "multiply" : "divide"));
    setInputValue("");
    setResultValue(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Image source={require("./assets/syp.jpg")} style={styles.image} />

      <Text style={styles.title}>
        {mode === "divide"
          ? "التحويل لليرة السورية الجديدة"
          : "التحويل لليرة السورية القديمة"}
      </Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder={
          mode === "divide"
            ? "ادخل المبلغ بالليرة السورية القديمة"
            : "ادخل المبلغ بالليرة السورية الجديدة"
        }
        placeholderTextColor="#666"
        value={inputValue}
        onChangeText={handleChange}
      />
      <View style={{ flexDirection: "row" }}>
        <TouchableOpacity
          style={[styles.button, styles.switchButton]}
          onPress={toggleMode}
        >
          <Text style={styles.buttonText1}>عكس العملية</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button1} onPress={calculate}>
          <Text style={styles.buttonText}>تحويل</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.resultBox}>
        <Text style={styles.resultText}>
          {resultValue.toLocaleString("en-US")}
        </Text>
      </View>
      <Text
        style={{ fontSize: 12, color: "#fff", fontFamily: "bold", top: 190 }}
      >
        هذا التطبيق غير حكومي أو رسمي
      </Text>
      <TouchableOpacity
        style={{ marginTop: 200 }}
        onPress={setshowModal.bind(this, true)}
      >
        <Text style={{ fontSize: 12, color: "#fff", fontFamily: "bold" }}>
          <Ionicons name="information-circle-outline" size={15} color="white" />
          حول التطبيق
        </Text>
      </TouchableOpacity>
      <AboutModal visible={showModal} onClose={() => setshowModal(false)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#082922",
    padding: 20,
    justifyContent: "center",
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === "android" ? 40 : 0,
    alignItems: "center",
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "normal",
    textAlign: "center",
    marginBottom: 30,
    fontFamily: "bold",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    textAlign: "center",
    fontFamily: "bold",
    width: "100%",
  },

  button: {
    backgroundColor: "#b7a97a",
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
    marginLeft: 5,
    alignItems: "center",
    width: 100,
    height: 50,
  },
  switchButton: {
    marginRight: 10,
  },
  button1: {
    backgroundColor: "#b7a97a",
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
    marginRight: 5,
    alignItems: "center",
    width: 243,
    height: 50,
  },
  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "bold",
  },
  buttonText1: {
    color: "#fff",
    fontSize: 10.5,
    fontFamily: "bold",
  },

  resultBox: {
    marginTop: 15,
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
    width: "100%",
    fontFamily: "bold",
  },

  resultTitle: {
    fontSize: 16,
    color: "#666",
    fontFamily: "bold",
  },

  resultText: {
    fontSize: 15,
    marginTop: 5,
    fontWeight: "bold",
    textAlign: "center",
    fontFamily: "bold",
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: "cover",
    marginBottom: 20,
  },
});

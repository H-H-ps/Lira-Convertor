import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Linking,
  Modal,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import hh from "./assets/hh.jpg";
import { useFonts } from "expo-font";

const AboutModal = ({ visible, onClose }) => {
  const [fontsLoaded] = useFonts({
      arab: require("./assets/fonts/Cairo-Bold.ttf"),
    });
  
    if (!fontsLoaded) {
      return null;
    }
  const openFacebookProfile = (url) => {
    Linking.openURL(url).catch(() => {
      alert("تعذر فتح الرابط، يرجى التأكد من تثبيت تطبيق فيسبوك");
    });
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* زر إغلاق في الزاوية */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={28} color="#374151" />
          </TouchableOpacity>

          {/* Header Section */}
          <View style={styles.header}>
            <Image source={hh} style={styles.image} resizeMode="contain" />
          </View>

          {/* Version Info */}
          <View style={styles.versionContainer}>
            <Text style={styles.developerText}>تطوير H&H</Text>
          </View>

          {/* Contact Section */}
          <View style={styles.contactContainer}>
            <View style={styles.contactHeader}>
              <Text style={styles.contactTitle}>
              هذا التطبيق غير حكومي ,
              {"                                 "}
                للمزيد من التطبيقات او للتواصل على فيسبوك:
                <Ionicons name="logo-facebook" size={24} color="blue" />
              </Text>
            </View>

            <View style={styles.linksContainer}>
              <TouchableOpacity
                onPress={() =>
                  openFacebookProfile(
                    "https://www.facebook.com/share/18wHhTEVHB/"
                  )
                }
                style={styles.linkButton}
              >
                <Text style={styles.linkText}>الصفحة الرسمية</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  openFacebookProfile("https://www.facebook.com/HBH690")
                }
                style={styles.linkButton}
              >
                <Text style={styles.linkText}>حسن</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  openFacebookProfile(
                    "https://www.facebook.com/profile.php?id=100013074136300"
                  )
                }
                style={styles.linkButton}
              >
                <Text style={styles.linkText}>حازم</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    backgroundColor: "white",
    width: "90%",
    padding: 20,
    borderRadius: 16,
    maxWidth: 400,
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 12,
    right: 12,
    zIndex: 10,
  },
  header: {
    alignItems: "center",
    marginTop: 40,
  },
  image: {
    width: 208,
    height: 208,
  },
  versionContainer: {
    alignItems: "center",
    marginBottom: 32,
  },

  developerText: {
    fontSize: 20,
    color: "#EA580C",
    fontFamily: "arab",
    textAlign: "center",
  },
  contactContainer: {
    marginBottom: 32,
  },
  contactHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  contactTitle: {
    fontSize: 15,
    marginRight: 8,
    fontFamily: "arab",
    textAlign: "center",
  },
  linksContainer: {
    gap: 16,
  },
  linkButton: {
    backgroundColor: "#DBEAFE",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },
  linkText: {
    fontSize: 18,
    color: "#2563EB",
    textAlign: "center",
    fontFamily: "arab",
  },
});

export default AboutModal;

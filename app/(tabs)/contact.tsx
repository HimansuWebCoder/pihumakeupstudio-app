import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

export default function Contact() {
  const phone = "919438222888";

  const tabBarHeight = useBottomTabBarHeight();

  const openLink = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert("Error", "Cannot open this link");
      }
    } catch (err) {
      console.log("Link error:", err);
      Alert.alert("Error", "Something went wrong");
    }
  };

  const openMap = () => {
    openLink(
      "https://www.google.com/maps/search/?api=1&query=Pihu+Makeup+Studio+Salon+Bhubaneswar",
    );
  };

  const callNow = () => {
    openLink(`tel:${phone}`);
  };

  const openWhatsApp = () => {
    const msg = "Hello, I want to inquire about your services.";
    openLink(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`);
  };

  type InfoRowProps = {
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
    value: string;
  };

  const InfoRow = ({ icon, label, value }: InfoRowProps) => (
    <View style={styles.infoRow}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={18} color="#3a7d5c" />
      </View>
      <View style={styles.infoTextBox}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: BG }} edges={["top"]}>
      <View style={styles.root}>
        <StatusBar barStyle="dark-content" backgroundColor="#e8f5ed" />

        <ScrollView
          style={styles.container}
          contentContainerStyle={{
            ...styles.scrollContent,
            // paddingBottom: tabBarHeight, // ✅ fix here
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Top decorative dots */}
          {/* <View style={styles.topStrip}>
          <View style={styles.stripDot} />
          <View style={[styles.stripDot, { opacity: 0.5 }]} />
          <View style={[styles.stripDot, { opacity: 0.25 }]} />
        </View> */}

          {/* Header */}
          <View style={styles.header}>
            {/* <Text style={styles.eyebrow}>PIHU MAKEUP STUDIO</Text> */}
            <Text style={styles.title}>Visit Us</Text>
            <Text style={styles.subtitle}>Get in touch with us</Text>
          </View>

          {/* Info Card */}
          <View style={styles.card}>
            <View style={styles.cardAccent} />

            <InfoRow
              icon="location-outline"
              label="Address"
              value="Baba Akhandalamani Complex, Sundarapada Rd, Bhubaneswar, Odisha 751002"
            />

            <View style={styles.separator} />

            <InfoRow icon="call-outline" label="Phone" value="+91 9438222888" />

            <View style={styles.separator} />

            <InfoRow
              icon="mail-outline"
              label="Email"
              value="pihumakeupstudio8@gmail.com"
            />

            <View style={styles.separator} />

            <InfoRow
              icon="time-outline"
              label="Hours"
              value="Monday – Sunday · 10:00 AM – 8:30 PM"
            />
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.callBtn}
              onPress={callNow}
              activeOpacity={0.82}
            >
              <Ionicons name="call" size={18} color="#fff" />
              <Text style={styles.callBtnText}>Call</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.whatsappBtn}
              onPress={openWhatsApp}
              activeOpacity={0.82}
            >
              <Ionicons name="logo-whatsapp" size={18} color="#fff" />
              <Text style={styles.waBtnText}>WhatsApp</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.directionsBtn}
              onPress={openMap}
              activeOpacity={0.82}
            >
              <Ionicons name="navigate" size={18} color="#3a7d5c" />
              <Text style={styles.dirBtnText}>Directions</Text>
            </TouchableOpacity>
          </View>

          {/* Map Section */}
          <View style={styles.mapWrapper}>
            <View style={styles.mapHeader}>
              <Ionicons name="map-outline" size={15} color="#3a7d5c" />
              <Text style={styles.mapLabel}>LOCATION</Text>
            </View>
            <View style={styles.mapContainer}>
              <WebView
                source={{
                  uri: "https://www.google.com/maps?q=Pihu+Makeup+Studio+Salon+Bhubaneswar",
                }}
                style={{ flex: 1 }}
                startInLoadingState={true}
              />
            </View>
            <TouchableOpacity
              style={styles.mapFooter}
              onPress={openMap}
              activeOpacity={0.75}
            >
              <Text style={styles.mapFooterText}>Open in Google Maps</Text>
              <Ionicons name="arrow-forward" size={13} color="#3a7d5c" />
            </TouchableOpacity>
          </View>

          {/* Bottom tagline */}
          <Text style={styles.tagline}>Beauty is our passion</Text>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
const BG = "#F4F9F6";
const SAGE = "#e8f5ed";
const SAGE_MID = "#c9e8d4";
const SAGE_DARK = "#5EA295";
const SAGE_DEEP = "#5EA295";
const WHITE = "#ffffff";
const TEXT_DARK = "#1a2e22";
const TEXT_MID = "#5EA295";
const TEXT_MUTED = "#5EA295";
const CARD_BG = "#f5fbf7";

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: SAGE,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },

  // Top strip
  topStrip: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    paddingTop: 14,
    paddingBottom: 2,
  },
  stripDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: SAGE_DARK,
  },

  // Header
  header: {
    paddingHorizontal: 26,
    paddingTop: 24,
    paddingBottom: 28,
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 4,
    color: SAGE_DARK,
    fontWeight: "700",
    marginBottom: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: TEXT_DARK,
    letterSpacing: -1,
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 14,
    color: TEXT_MID,
    marginTop: 1,
    fontStyle: "italic",
  },

  // Card
  card: {
    marginHorizontal: 18,
    backgroundColor: CARD_BG,
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: SAGE_MID,
    marginBottom: 18,
    overflow: "hidden",
  },
  cardAccent: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: SAGE_DARK,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },

  // Info rows
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 4,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: SAGE_MID,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
    marginTop: 2,
  },
  infoTextBox: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 10,
    letterSpacing: 2,
    color: SAGE_DARK,
    fontWeight: "700",
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    color: TEXT_DARK,
    lineHeight: 20,
    fontWeight: "500",
  },
  separator: {
    height: 1,
    backgroundColor: SAGE_MID,
    marginVertical: 16,
  },

  // Actions
  actions: {
    flexDirection: "row",
    marginHorizontal: 18,
    gap: 10,
    marginBottom: 22,
  },
  callBtn: {
    flex: 1,
    backgroundColor: SAGE_DEEP,
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  callBtnText: {
    color: WHITE,
    fontWeight: "700",
    fontSize: 14,
  },
  whatsappBtn: {
    flex: 1.6,
    backgroundColor: "#5EA295",
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  waBtnText: {
    color: WHITE,
    fontWeight: "700",
    fontSize: 14,
  },
  directionsBtn: {
    flex: 1.3,
    backgroundColor: WHITE,
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    borderWidth: 1.5,
    borderColor: SAGE_DARK,
  },
  dirBtnText: {
    color: SAGE_DARK,
    fontWeight: "700",
    fontSize: 13,
  },

  // Map
  mapWrapper: {
    marginHorizontal: 18,
    backgroundColor: CARD_BG,
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: SAGE_MID,
    marginBottom: 28,
  },
  mapHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: SAGE_MID,
  },
  mapLabel: {
    fontSize: 10,
    letterSpacing: 3,
    color: SAGE_DARK,
    fontWeight: "700",
  },
  mapContainer: {
    height: 280,
  },
  mapFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 13,
    borderTopWidth: 1,
    borderTopColor: SAGE_MID,
  },
  mapFooterText: {
    fontSize: 13,
    color: SAGE_DARK,
    fontWeight: "600",
  },

  // Tagline
  tagline: {
    textAlign: "center",
    color: TEXT_MUTED,
    fontSize: 12,
    letterSpacing: 2,
  },
});

import { Ionicons } from "@expo/vector-icons";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import React, { useState } from "react";
import {
  Linking,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Modal from "react-native-modal";
import { SafeAreaView } from "react-native-safe-area-context";
// ─── Design Tokens (Light Pastel Green) ───────────────────────
const BG = "#edf7f1"; // soft sage background
const CARD_BG = "#ffffff"; // pure white card
const SURFACE = "#f4fbf7"; // slightly off-white inputs
const BORDER = "#c3e6d0"; // soft sage border
const GREEN = "#5EA295"; // rich forest green (primary)
const GREEN_LITE = "#d4f0e2"; // light mint for chips/badges
const TEXT_DARK = "#1a2e22"; // near-black green tint
const TEXT_MID = "#4a6657"; // medium tone
const TEXT_MUTED = "#93b5a4"; // muted placeholder

// ─── Types ────────────────────────────────────────────────────
interface Service {
  name: string;
  icon: string;
}

type FocusedInput = "name" | "phone" | null;

export default function Booking() {
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [service, setService] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [date, setDate] = useState<Date>(new Date());
  const [showDate, setShowDate] = useState<boolean>(false);
  const [serviceModal, setServiceModal] = useState<boolean>(false);
  const [timeModal, setTimeModal] = useState<boolean>(false);
  const [focusedInput, setFocusedInput] = useState<FocusedInput>(null);

  const tabBarHeight = useBottomTabBarHeight();

  const services: Service[] = [
    { name: "Bridal Makeup", icon: "💍" },
    { name: "Party Makeup", icon: "🪞" },
    { name: "Haircut & Styling", icon: "✂️" },
    { name: "Hair Coloring", icon: "🎨" },
    { name: "Facial", icon: "💆🏻‍♀️" },
    { name: "Manicure", icon: "💅" },
    { name: "Pedicure", icon: "🌸" },
  ];

  const times: string[] = [
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
  ];

  const formatDate = (d: Date): string => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };

  const handleBooking = (): void => {
    if (!name || !phone || !service || !time) {
      alert("Please fill all fields");
      return;
    }

    const message = `✨ *New Appointment Request* ✨
💄 *Pihu Makeup Studio & Salon*

━━━━━━━━━━━━━━━━━━━

👤 *Name:* ${name}
📞 *Phone:* ${phone}
💆 *Service:* _${service}_
📅 *Date:* ${formatDate(date)}
⏰ *Time:* ${time}

━━━━━━━━━━━━━━━━━━━

_Your glow day is officially booked! 🌿_
_Get ready to feel refreshed, radiant & absolutely beautiful. ✨_

We'll confirm your slot shortly.
See you soon, gorgeous! 💄
— *Team Pihu* 🌸`;

    Linking.openURL(
      `https://wa.me/9438222888?text=${encodeURIComponent(message)}`,
    );
  };

  const onDateChange = (
    event: DateTimePickerEvent,
    selectedDate?: Date,
  ): void => {
    setShowDate(false);
    if (selectedDate) setDate(selectedDate);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: BG }} edges={["top"]}>
      <View style={styles.root}>
        <StatusBar barStyle="dark-content" backgroundColor={BG} />

        {/* Decorative top strip */}
        {/* <View style={styles.topStrip}>
        <View style={styles.stripDot} />
        <View style={[styles.stripDot, { opacity: 0.5 }]} />
        <View style={[styles.stripDot, { opacity: 0.25 }]} />
      </View> */}

        <ScrollView
          style={styles.container}
          contentContainerStyle={{
            ...styles.scrollContent,
            // paddingBottom: tabBarHeight, // ✅ fix here
            backgroundColor: BG,
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            {/* <Text style={styles.eyebrow}>PIHU MAKEUP STUDIO</Text> */}
            <Text style={styles.title}>Book Your{"\n"}Appointment</Text>
            <View style={styles.titleUnderline} />
            <Text style={styles.headerSub}>
              Here to make you feel your best
            </Text>
          </View>

          {/* Form Card */}
          <View style={styles.card}>
            {/* Green top accent bar on card */}
            <View style={styles.cardAccentBar} />

            {/* Name */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>FULL NAME</Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedInput === "name" && styles.inputFocused,
                ]}
              >
                <Text style={styles.inputIcon}>👤</Text>
                <TextInput
                  placeholder="Your Name"
                  placeholderTextColor={TEXT_MUTED}
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  onFocus={() => setFocusedInput("name")}
                  onBlur={() => setFocusedInput(null)}
                />
              </View>
            </View>

            {/* Phone */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>PHONE NUMBER</Text>
              <View
                style={[
                  styles.inputWrapper,
                  focusedInput === "phone" && styles.inputFocused,
                ]}
              >
                <Text style={styles.inputIcon}>📞</Text>
                <TextInput
                  placeholder="Your Phone"
                  placeholderTextColor={TEXT_MUTED}
                  style={styles.input}
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                  onFocus={() => setFocusedInput("phone")}
                  onBlur={() => setFocusedInput(null)}
                />
              </View>
            </View>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>DETAILS</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Service */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>SERVICE</Text>
              <TouchableOpacity
                style={styles.inputWrapper}
                onPress={() => setServiceModal(true)}
                activeOpacity={0.8}
              >
                <Text style={styles.inputIcon}>💄</Text>
                <Text style={[styles.input, !service && { color: TEXT_MUTED }]}>
                  {service || "Select a Service"}
                </Text>
                <Text style={styles.chevron}>›</Text>
              </TouchableOpacity>
            </View>

            {/* Date */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>DATE</Text>
              <TouchableOpacity
                style={styles.inputWrapper}
                onPress={() => setShowDate(true)}
                activeOpacity={0.8}
              >
                <Text style={styles.inputIcon}>📅</Text>
                <Text style={styles.input}>{formatDate(date)}</Text>
                <Text style={styles.chevron}>›</Text>
              </TouchableOpacity>
            </View>

            {/* Time */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>TIME</Text>
              <TouchableOpacity
                style={styles.inputWrapper}
                onPress={() => setTimeModal(true)}
                activeOpacity={0.8}
              >
                <Text style={styles.inputIcon}>⏰</Text>
                <Text style={[styles.input, !time && { color: TEXT_MUTED }]}>
                  {time || "Select Time Slot"}
                </Text>
                <Text style={styles.chevron}>›</Text>
              </TouchableOpacity>
            </View>

            {/* CTA Button */}
            <TouchableOpacity
              style={styles.button}
              onPress={handleBooking}
              activeOpacity={0.85}
            >
              <View style={styles.buttonInner}>
                <Ionicons name="logo-whatsapp" size={22} color="#fff" />
                <Text style={styles.buttonText}>Confirm on WhatsApp</Text>
              </View>
            </TouchableOpacity>

            <Text style={styles.footerNote}>
              We will confirm your slot within 30 minutes
            </Text>
          </View>

          <Text style={styles.bottomTagline}>Beauty is our passion</Text>
        </ScrollView>

        {/* Date Picker */}
        {showDate && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onDateChange}
          />
        )}

        {/* SERVICE MODAL */}
        <Modal
          isVisible={serviceModal}
          onBackdropPress={() => setServiceModal(false)}
          onBackButtonPress={() => setServiceModal(false)}
          style={styles.modalOuter}
          animationIn="slideInUp"
          animationOut="slideOutDown"
          backdropOpacity={0.35}
        >
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Choose Service</Text>
            {services.map((item) => (
              <TouchableOpacity
                key={item.name}
                style={[
                  styles.modalOption,
                  service === item.name && styles.modalOptionActive,
                ]}
                onPress={() => {
                  setService(item.name);
                  setServiceModal(false);
                }}
                activeOpacity={0.75}
              >
                <Text style={styles.modalOptionIcon}>{item.icon}</Text>
                <Text
                  style={[
                    styles.modalOptionText,
                    service === item.name && styles.modalOptionTextActive,
                  ]}
                >
                  {item.name}
                </Text>
                {service === item.name && (
                  <Text style={styles.modalCheck}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </Modal>

        {/* TIME MODAL */}
        <Modal
          isVisible={timeModal}
          onBackdropPress={() => setTimeModal(false)}
          onBackButtonPress={() => setTimeModal(false)}
          style={styles.modalOuter}
          animationIn="slideInUp"
          animationOut="slideOutDown"
          backdropOpacity={0.35}
        >
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Select Time Slot</Text>
            <View style={styles.timeGrid}>
              {times.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.timeChip,
                    time === item && styles.timeChipActive,
                  ]}
                  onPress={() => {
                    setTime(item);
                    setTimeModal(false);
                  }}
                  activeOpacity={0.75}
                >
                  <Text
                    style={[
                      styles.timeChipText,
                      time === item && styles.timeChipTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: BG },

  // Top dots
  topStrip: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    paddingTop: 14,
  },
  stripDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: GREEN },

  container: { flex: 1 },
  scrollContent: { paddingBottom: 40 },

  // Header
  header: {
    paddingHorizontal: 26,
    paddingTop: 22,
    paddingBottom: 26,
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 4,
    color: GREEN,
    fontWeight: "700",
    marginBottom: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: TEXT_DARK,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  titleUnderline: {
    marginTop: 5,
    width: 44,
    height: 2,
    backgroundColor: GREEN,
    borderRadius: 2,
  },
  headerSub: {
    marginTop: 10,
    fontSize: 13,
    color: TEXT_MID,
    fontStyle: "italic",
  },

  // Card
  card: {
    marginHorizontal: 18,
    backgroundColor: CARD_BG,
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: BORDER,
    overflow: "hidden",
    // iOS shadow
    shadowColor: "#2d8a5e",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  cardAccentBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: GREEN,
  },

  // Fields
  fieldGroup: { marginBottom: 18, marginTop: 2 },
  label: {
    fontSize: 10,
    letterSpacing: 3,
    color: GREEN,
    fontWeight: "700",
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: SURFACE,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  inputFocused: { borderColor: GREEN, borderWidth: 1.5 },
  inputIcon: { fontSize: 17, marginRight: 12 },
  input: { flex: 1, fontSize: 15, color: TEXT_DARK, fontWeight: "500" },
  chevron: { fontSize: 22, color: TEXT_MUTED, fontWeight: "300" },

  // Divider
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
    marginBottom: 20,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: BORDER },
  dividerText: {
    fontSize: 9,
    letterSpacing: 3,
    color: TEXT_MUTED,
    marginHorizontal: 12,
    fontWeight: "700",
  },

  // Button
  button: {
    marginTop: 10,
    borderRadius: 16,
    backgroundColor: GREEN,
    shadowColor: GREEN,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  buttonInner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    gap: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
    letterSpacing: 0.5,
  },

  footerNote: {
    textAlign: "center",
    color: TEXT_MUTED,
    fontSize: 12,
    marginTop: 14,
    letterSpacing: 0.2,
  },

  bottomTagline: {
    textAlign: "center",
    color: TEXT_MUTED,
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 28,
  },

  // Modal
  modalOuter: { justifyContent: "flex-end", margin: 0 },
  modalSheet: {
    backgroundColor: CARD_BG,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 26,
    paddingBottom: 42,
    borderTopWidth: 1,
    borderColor: BORDER,
  },
  modalHandle: {
    width: 38,
    height: 4,
    backgroundColor: BORDER,
    borderRadius: 4,
    alignSelf: "center",
    marginBottom: 22,
  },
  modalTitle: {
    fontSize: 12,
    letterSpacing: 3,
    color: GREEN,
    fontWeight: "700",
    marginBottom: 18,
  },
  modalOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginBottom: 5,
  },
  modalOptionActive: {
    backgroundColor: GREEN_LITE,
    borderWidth: 1,
    borderColor: GREEN + "55",
  },
  modalOptionIcon: { fontSize: 20, marginRight: 14 },
  modalOptionText: {
    flex: 1,
    fontSize: 15,
    color: TEXT_DARK,
    fontWeight: "500",
  },
  modalOptionTextActive: { color: GREEN, fontWeight: "700" },
  modalCheck: { color: GREEN, fontSize: 17, fontWeight: "700" },

  // Time chips
  timeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  timeChip: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: SURFACE,
  },
  timeChipActive: { backgroundColor: GREEN, borderColor: GREEN },
  timeChipText: { color: TEXT_MID, fontSize: 13, fontWeight: "600" },
  timeChipTextActive: { color: "#fff", fontWeight: "800" },
});

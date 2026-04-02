import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  FlatList,
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

// ─── Updated Design Tokens (Light Pastel Green) ──────────────
const BG = "#f9f4f4"; // Very light mint-white background
const CARD_BG = "#FFFFFF"; // Pure white cards
const BORDER = "#E2EDE7"; // Softest sage border
const TEXT = "#205740"; // Deep forest green for readability
const MUTED = "#6B8E7E"; // Muted sage-grey
const ACCENT = "#5EA295"; // Sage green (Replaces Gold)
const WHITE = "#FFFFFF";

// ─── Data ────────────────────────────────────────────────────
// const images = [
//   "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
//   "https://images.unsplash.com/photo-1588776814546-ec7e6a9f4c29",
//   "https://images.unsplash.com/photo-1596464716127-f2a82984de30",
// ];

const images = [
  {
    id: "1",
    image: require("../../assets/images/bridal.png"),
  },
];

const expertiseData = [
  { id: "1", title: "Professional Makeup", emoji: "💄" },
  { id: "2", title: "Bridal Services", emoji: "💍" },
  { id: "3", title: "Party Makeup", emoji: "💅🏻" },
  { id: "4", title: "HD Makeup", emoji: "🪞" },
  { id: "5", title: "Hair Styling", emoji: "✂️" },
  { id: "6", title: "Skin Care", emoji: "💆🏻‍♀️" },
];

const servicesData = [
  {
    id: "1",
    title: "Bridal Makeup",
    image: "https://pihumakeupstudio.com/images/bridal1.webp",
  },
  {
    id: "2",
    title: "Party Makeup",
    image: "https://pihumakeupstudio.com/images/party1.webp",
  },
  {
    id: "3",
    title: "HD Makeup",
    image: "https://pihumakeupstudio.com/images/hd-makeup.webp",
  },
  {
    id: "4",
    title: "Hair Styling",
    image: "https://pihumakeupstudio.com/images/hair1.webp",
  },
];

// const servicesData = [
//   {
//     id: "1",
//     title: "Bridal Makeup",
//     image: require("../../assets/images/bridal.jpg"),
//   },
//   {
//     id: "2",
//     title: "Party Makeup",
//     image: require("../../assets/images/party.jpg"),
//   },
//   {
//     id: "3",
//     title: "HD Makeup",
//     image: require("../../assets/images/hd.jpg"),
//   },
//   {
//     id: "4",
//     title: "Airbrush Makeup",
//     image: require("../../assets/images/airbrush.jpg"),
//   },
// ];

const galleryImages = [
  "https://pihumakeupstudio.com/images/studio.webp",
  "https://pihumakeupstudio.com/images/studio1.webp",
  "https://pihumakeupstudio.com/images/studio3.webp",
  "https://pihumakeupstudio.com/images/studio4.webp",
  "https://pihumakeupstudio.com/images/studio2.webp",
];

// ─── Types ───────────────────────────────────────────────────
interface ServiceItem {
  id: string;
  title: string;
  // image: ImageSourcePropType; // ✅ FIX
  image: string;
}

interface bannerImageItem {
  id: string;
  image: ImageSourcePropType; // ✅ FIX
}

interface ExpertiseItem {
  id: string;
  title: string;
  emoji: string;
}

// ─── Sub-components ──────────────────────────────────────────
function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionHeaderLeft}>
        <View style={styles.sectionAccentDot} />
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    </View>
  );
}

function ServiceCard({ item }: { item: ServiceItem }) {
  const router = useRouter();
  return (
    <View style={styles.serviceCard}>
      <View style={styles.serviceImageWrap}>
        <Image
          // source={item.image}
          source={{ uri: item.image }}
          style={styles.serviceImage}
          resizeMode="cover"
        />
        <View style={styles.serviceImageOverlay} />
      </View>
      <View style={styles.serviceCardBody}>
        <Text style={styles.serviceCardTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.bookBtn,
            pressed && { opacity: 0.85, transform: [{ scale: 0.97 }] },
          ]}
          onPress={() =>
            router.push({
              pathname: "/booking",
              params: { service: "General Booking" },
            })
          }
        >
          <Text style={styles.bookBtnText}>Book Now</Text>
        </Pressable>
      </View>
    </View>
  );
}

function ExpertiseCard({ item }: { item: ExpertiseItem }) {
  return (
    <View style={styles.expertiseCard}>
      <View style={styles.expertiseEmojiWrap}>
        <Text style={styles.expertiseEmoji}>{item.emoji}</Text>
      </View>
      <Text style={styles.expertiseTitle} numberOfLines={2}>
        {item.title}
      </Text>
    </View>
  );
}

// ─── Main Screen ─────────────────────────────────────────────
export default function HomeScreen() {
  const tabBarHeight = useBottomTabBarHeight();
  const router = useRouter();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: BG }} edges={["top"]}>
      <View style={styles.root}>
        <StatusBar barStyle="dark-content" backgroundColor={BG} />

        <ScrollView
          style={styles.container}
          contentContainerStyle={{
            ...styles.scrollContent,
            // paddingBottom: tabBarHeight, // ✅ fix here
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* ── Studio Name Banner (above carousel) ── */}
          <View style={styles.studioTopBar}>
            <View style={styles.studioTopDots}>
              <View style={styles.topDot} />
              <View style={[styles.topDot, { opacity: 0.5 }]} />
              <View style={[styles.topDot, { opacity: 0.25 }]} />
            </View>
            <Text style={styles.studioName}>PIHU MAKEUP STUDIO</Text>
            <Text style={styles.studioTagline}>Bhubaneswar, Odisha</Text>
          </View>

          {/* ── Hero Carousel ── */}
          <View style={{ backgroundColor: "#f5f5f5" }}>
            <Carousel
              width={width}
              height={200}
              data={images}
              autoPlay
              autoPlayInterval={3000}
              loop
              scrollAnimationDuration={2000}
              pagingEnabled
              snapEnabled
              mode="parallax"
              modeConfig={{
                parallaxScrollingScale: 0.9,
                parallaxScrollingOffset: 100,
              }}
              renderItem={({ item }: { item: bannerImageItem }) => (
                <View style={{ width: width, height: 200, overflow: "hidden" }}>
                  <Image
                    // source={{ uri: item }}
                    source={item.image}
                    style={{ width: "100%", height: "100%" }}
                    resizeMode="cover"
                  />
                </View>
              )}
            />
          </View>

          {/* ── Welcome Text ── */}
          <View style={styles.welcomeBlock}>
            <Text style={styles.welcomeTitle}>
              Your Beauty,{"\n"}Our Craft.
            </Text>
            <Text style={styles.welcomeBody}>
              Premium makeup artistry & hair services tailored for every
              occasion.
            </Text>
          </View>

          {/* ── CTA Button ── */}
          <Pressable
            style={({ pressed }) => [
              styles.mainBtn,
              pressed && { opacity: 0.88, transform: [{ scale: 0.98 }] },
            ]}
            onPress={() =>
              router.push({
                pathname: "/booking",
                params: { service: "General Booking" },
              })
            }
          >
            <Text style={styles.mainBtnText}>Book an Appointment</Text>
          </Pressable>

          {/* ── Our Services ── */}
          <SectionHeader title="Our Services" subtitle="Swipe to explore →" />

          <FlatList
            data={servicesData}
            keyExtractor={(item: ServiceItem) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
            renderItem={({ item }: { item: ServiceItem }) => (
              <ServiceCard item={item} />
            )}
          />

          {/* ── Our Expertise ── */}
          <SectionHeader title="Our Expertise" />

          <FlatList
            data={expertiseData}
            keyExtractor={(item: ExpertiseItem) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToAlignment="start"
            snapToInterval={130}
            disableIntervalMomentum
            initialNumToRender={4}
            maxToRenderPerBatch={4}
            windowSize={5}
            removeClippedSubviews
            contentContainerStyle={styles.horizontalList}
            renderItem={({ item }: { item: ExpertiseItem }) => (
              <ExpertiseCard item={item} />
            )}
          />

          {/* ── Grooming Gallery ── */}
          <SectionHeader title="Your Grooming Space" />

          <View style={styles.gallery}>
            {galleryImages.map((uri, index) => (
              <View key={index} style={styles.galleryItem}>
                <Image
                  source={{ uri }}
                  style={styles.galleryImg}
                  resizeMode="cover"
                />
                <View style={styles.galleryOverlay} />
              </View>
            ))}
          </View>

          {/* ── Footer note ── */}
          <Text style={styles.footer}>Beauty is our passion</Text>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

// ─── Styles ──────────────────────────────────────────────────
const CARD_W = width / 2 - 24;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },

  // ── Studio Top Bar ──
  studioTopBar: {
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 14,
    paddingHorizontal: 16,
  },
  studioTopDots: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 10,
  },
  topDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: ACCENT,
  },
  studioName: {
    fontSize: 11,
    letterSpacing: 5,
    color: ACCENT,
    fontWeight: "700",
    marginBottom: 4,
  },
  studioTagline: {
    fontSize: 12,
    color: MUTED,
    letterSpacing: 1,
  },

  // ── Carousel ──
  carouselWrapper: {
    marginHorizontal: 16,
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 6,
    elevation: 4, // Light shadow for better look on white
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },

  // ── Welcome ──
  welcomeBlock: {
    paddingHorizontal: 20,
    paddingTop: 26,
    paddingBottom: 10,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: "900", // Stronger weight for readability
    color: TEXT,
    letterSpacing: -1,
    lineHeight: 38,
    marginBottom: 10,
  },
  welcomeBody: {
    fontSize: 14,
    color: MUTED,
    lineHeight: 21,
    fontStyle: "italic",
    fontWeight: "500",
  },

  // ── CTA Button ──
  mainBtn: {
    marginHorizontal: 16,
    marginTop: 18,
    marginBottom: 30,
    backgroundColor: ACCENT,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    elevation: 5,
    shadowColor: ACCENT,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  mainBtnText: {
    color: WHITE,
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.5,
  },

  // ── Section Header ──
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 14,
    marginTop: 4,
  },
  sectionHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  sectionAccentDot: {
    width: 4,
    height: 18,
    backgroundColor: ACCENT,
    borderRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: TEXT,
    letterSpacing: -0.5,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: MUTED,
    fontWeight: "600",
  },

  // ── Horizontal list padding ──
  horizontalList: {
    paddingHorizontal: 16,
    paddingBottom: 28,
    gap: 12,
  },

  // ── Service Card ──
  serviceCard: {
    width: CARD_W,
    backgroundColor: CARD_BG,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: BORDER,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  serviceImageWrap: {
    width: "100%",
    aspectRatio: 0.6,
    position: "relative",
  },
  serviceImage: {
    width: "100%",
    height: "100%",
  },
  serviceImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.05)",
  },
  serviceCardBody: {
    padding: 12,
  },
  serviceCardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: TEXT,
    marginBottom: 12,
    lineHeight: 18,
  },
  bookBtn: {
    backgroundColor: ACCENT,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
  },
  bookBtnText: {
    color: WHITE,
    fontWeight: "800",
    fontSize: 12,
  },

  // ── Expertise Card ──
  expertiseCard: {
    width: 120,
    backgroundColor: CARD_BG,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    elevation: 2,
  },
  expertiseEmojiWrap: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#F0F7F4", // Very soft green tint
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: BORDER,
  },
  expertiseEmoji: {
    fontSize: 24,
  },
  expertiseTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: TEXT,
    textAlign: "center",
    lineHeight: 16,
  },

  // ── Gallery ──
  gallery: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 12,
  },
  galleryItem: {
    width: (width - 42) / 2,
    height: 120,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: BORDER,
    elevation: 2,
  },
  galleryImg: {
    width: "100%",
    height: "100%",
  },
  galleryOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.05)",
  },

  // ── Footer ──
  footer: {
    textAlign: "center",
    color: MUTED,
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 10,
    fontWeight: "600",
  },
});

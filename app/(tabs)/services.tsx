import { Ionicons } from "@expo/vector-icons";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { categoryContent, services } from "../../data/services";

const screenWidth = Dimensions.get("window").width;
const CARD_WIDTH = (screenWidth - 48) / 2;

const categories = [
  "Makeup",
  "Hair",
  "Facial",
  "Cleanup",
  "Mask",
  "Threading",
  "Waxing",
  "Pedicure",
  "Manicure",
];

// const categoryImages: Record<string, string | number> = {
//   Makeup: "https://pihumakeupstudio.com/images/party1.webp",
//   Hair: "https://pihumakeupstudio.com/images/hair1.webp",
//   Bridal: "https://pihumakeupstudio.com/images/bridal6.webp",
//   Skincare: "https://pihumakeupstudio.com/images/skincare6.webp",
//   Nails: "https://images.unsplash.com/photo-1604654894610-df63bc536371",
//   Facial: require("../assets/images/facial.jpg"),
// };

const categoryImages: Record<string, string | number> = {
  Makeup: "https://pihumakeupstudio.com/images/party1.webp",
  Hair: "https://pihumakeupstudio.com/images/hair1.webp",
  Facial:
    "https://img.freepik.com/free-photo/young-girl-beauty-salon-cosmetology-room-lies-bed-relaxes-with-mask-her-face-patches-her-eyes_343596-4250.jpg?t=st=1774258176~exp=1774261776~hmac=5a16e434bba1e93d9173ae983382c6eba0a5cdfbbbee3f7f1ba83f50206ebfe1&w=2000",
  Cleanup:
    "https://img.freepik.com/free-photo/close-up-hairdresser-work_52683-130988.jpg?uid=R183799197&ga=GA1.1.790091471.1769006512&semt=ais_hybrid&w=740&q=80",
  Mask: "https://img.freepik.com/free-photo/cosmetologist-applying-mask-face-client-beauty-salon_1303-16787.jpg?t=st=1774241023~exp=1774244623~hmac=514aa4447b46b75b5b1f302120989687174e243b9bf1dea47e9638e91e8d9a77&w=2000",
  Threading:
    "https://img.freepik.com/free-photo/master-gently-doing-eyebrow-procedure-pretty-female-model_231208-3531.jpg?t=st=1774258285~exp=1774261885~hmac=9efb50b32adf069ac4102e7b13e731cb796facf23c8b6f8da00e33c36e542443&w=1060",
  Waxing:
    "https://img.freepik.com/free-photo/professional-woman-making-wax-another-woman-arm_1208-324.jpg?t=st=1774241068~exp=1774244668~hmac=7847da57ed1862b500ad81e84f87b5eb99f736fe6fa5c00ec5bc03f39a6b8405&w=2000",
  Pedicure:
    "https://img.freepik.com/free-photo/foot-washing-spa-before-treatment-spa-treatment-product-female-feet-hand-spa_1150-37704.jpg?t=st=1774242726~exp=1774246326~hmac=20856f47c0a50c3e73f3b40776c814350bfd544bb9de4c04f539b1f069a6614d&w=1060",
  Manicure:
    "https://img.freepik.com/free-photo/healthy-beautiful-manicure-manicurist_23-2148766558.jpg?t=st=1774241110~exp=1774244710~hmac=e895733b27d571f375b5dbf52599e14905c94b05a0bcda3f72186089eea8702e&w=2000",
};

const categoryEmojis: Record<string, string> = {
  Makeup: "💄",
  Hair: "✂️",
  Facial: "💆‍♀️",
  Cleanup: "🧼",
  Mask: "🧖‍♀️",
  Threading: "🧵",
  Waxing: "🍯",
  Pedicure: "🦶",
  Manicure: "💅",
};

// Pastel Green Accents (Different variants for each category)
const categoryAccent: Record<string, string> = {
  Makeup: "#5EA295", // Mint
  Hair: "#5EA295", // Sage
  Bridal: "#5EA295", // Pale Spring
  Skincare: "#5EA295", // Seafoam
  Nails: "#5EA295", // Mint
  Facial: "#5EA295",
  Pedicure: "#5EA295",
  Manicure: "#5EA295",
  Mask: "#5EA295",
  Threading: "#5EA295",
  Waxing: "#5EA295",
  Cleanup: "#5EA295",
};

type ServiceItem = {
  id: string;
  title: string;
  image: string;
  category: string;
};

export default function Services() {
  const tabBarHeight = useBottomTabBarHeight();
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<string>("Makeup");
  const visibleCategories = categories.slice(0, 3); // first 3
  const allCategories = categories;
  const [showFilter, setShowFilter] = useState(false);
  const [loadingImages, setLoadingImages] = useState<Record<string, boolean>>(
    {},
  );

  const filteredServices = services.filter(
    (item: ServiceItem) => item.category === activeCategory,
  );

  const accent = categoryAccent[activeCategory] ?? "#b7e4c7";

  const renderItem = ({ item }: { item: ServiceItem }) => (
    <Pressable
      onPress={() => router.push(`/service/${item.id}` as any)}
      style={({ pressed }) => [
        styles.card,
        {
          transform: [{ scale: pressed ? 0.97 : 1 }],
          opacity: pressed ? 0.92 : 1,
        },
      ]}
    >
      <View style={styles.imageContainer}>
        {/* Loader */}
        {loadingImages[item.id] !== false && (
          <View style={styles.loader}>
            <Ionicons name="image-outline" size={28} color="#ccc" />
          </View>
        )}

        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="cover"
          onLoadStart={() =>
            setLoadingImages((prev) => ({ ...prev, [item.id]: true }))
          }
          onLoadEnd={() =>
            setLoadingImages((prev) => ({ ...prev, [item.id]: false }))
          }
        />

        <View style={styles.imageOverlay} />
      </View>

      <View style={styles.cardBody}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <TouchableOpacity
          style={[styles.bookBtn, { backgroundColor: accent }]}
          onPress={() => router.push(`/service/${item.id}` as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.bookBtnText}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </Pressable>
  );

  const ListHeader = () => (
    <>
      <View style={styles.pageHeader}>
        {/* <Text style={[styles.eyebrow, { color: accent }]}>
          PIHU MAKEUP STUDIO
        </Text> */}
        <Text style={styles.pageTitle}>Our Services</Text>
        <Text style={styles.pageSubtitle}>
          Choose your perfect look & book instantly
        </Text>
      </View>

      <View
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}
      >
        {/* Quick Tabs */}
        {visibleCategories.map((cat) => {
          const isActive = activeCategory === cat;

          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setActiveCategory(cat)}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 20,
                borderWidth: 1,
                borderColor: isActive ? accent : "#E2EDE7",
                backgroundColor: isActive ? accent : "#fff",
                marginRight: 8,
                flexDirection: "row",
                alignItems: "center",
                gap: 4,
              }}
            >
              <Text>{categoryEmojis[cat]}</Text>
              <Text
                style={{ color: isActive ? "#fff" : "#6B8E7E", fontSize: 12 }}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}

        {/* Filter Icon */}
        <TouchableOpacity
          onPress={() => setShowFilter((prev) => !prev)}
          style={{
            padding: 10,
            borderRadius: 50,
            borderWidth: 1,
            borderColor: "#E2EDE7",
            backgroundColor: "#fff",
          }}
        >
          <Ionicons name="options-outline" size={18} color="#1B4332" />
        </TouchableOpacity>
      </View>

      {showFilter && (
        <View
          style={{
            backgroundColor: "#fff",
            borderRadius: 16,
            padding: 12,
            marginBottom: 16,
            elevation: 4,
            zIndex: 999,
            flexDirection: "row", // ✅ important
            flexWrap: "wrap", // ✅ important
            gap: 8,
          }}
        >
          {allCategories.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => {
                setActiveCategory(cat);
                setShowFilter(false);
              }}
              style={{
                paddingVertical: 12,
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <TouchableOpacity
                key={cat}
                onPress={() => {
                  setActiveCategory(cat);
                  setShowFilter(false);
                }}
                activeOpacity={0.8}
                style={{
                  paddingHorizontal: 4,
                  paddingVertical: 8,
                  borderRadius: 20,
                  backgroundColor: "#F4F9F6", // light bg
                  borderWidth: 1,
                  borderColor: "#E2EDE7",
                  marginRight: 2,
                  marginBottom: 2,
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{ fontSize: 14, color: "#1B4332", fontWeight: "600" }}
                >
                  {categoryEmojis[cat]} {cat}
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <View style={styles.bannerWrapper}>
        <Image
          source={
            typeof categoryImages[activeCategory] === "string"
              ? { uri: categoryImages[activeCategory] as string }
              : (categoryImages[activeCategory] as number)
          }
          style={styles.bannerImage}
          resizeMode="cover"
        />
        <View style={styles.bannerOverlay} />
        <View style={styles.bannerContent}>
          <View style={[styles.bannerBadge, { backgroundColor: accent }]}>
            <Text style={styles.bannerBadgeText}>
              {categoryEmojis[activeCategory]} {activeCategory}
            </Text>
          </View>
          <Text style={styles.bannerTitle}>{activeCategory} Services</Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.detailScroll}
        style={styles.detailContainer}
      >
        {categoryContent[activeCategory as keyof typeof categoryContent]?.map(
          (section: { title: string; items: string[] }) => (
            <View
              key={section.title}
              style={[styles.detailCard, { borderTopColor: accent }]}
            >
              <Text style={[styles.detailCardTitle, { color: accent }]}>
                {section.title}
              </Text>
              {section.items.map((item: string, index: number) => (
                <View style={styles.detailRow} key={`${item}-${index}`}>
                  <View style={[styles.checkDot, { backgroundColor: accent }]}>
                    <Ionicons name="checkmark" size={11} color={BG} />
                  </View>
                  <Text style={styles.detailText}>{item}</Text>
                </View>
              ))}
            </View>
          ),
        )}
      </ScrollView>

      <View style={styles.sectionLabelRow}>
        <View style={[styles.sectionLabelLine, { backgroundColor: accent }]} />
        <Text style={[styles.sectionLabel, { color: accent }]}>
          AVAILABLE SERVICES
        </Text>
        <View style={[styles.sectionLabelLine, { backgroundColor: accent }]} />
      </View>
    </>
  );

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <FlatList
        data={filteredServices}
        renderItem={renderItem}
        style={{ flex: 1, backgroundColor: BG }}
        keyExtractor={(item: ServiceItem) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={{
          ...styles.scrollContent,
          // paddingBottom: tabBarHeight, // ✅ fix here
          // backgroundColor: BG,
          // paddingHorizontal: 10,
        }}
        ListHeaderComponent={<ListHeader />}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

// ─── Pastel Green Design Tokens ──────────────────────────────
const BG = "#F4F9F6"; // Very light airy mint
const CARD_BG = "#FFFFFF"; // Crisp white for cards
const BORDER = "#E2EDE7"; // Softest sage border
const TEXT = "#1B4332"; // Deep forest green (readable contrast)
const MUTED = "#6B8E7E"; // Muted sage-grey
const WHITE = "#FFFFFF";

const styles = StyleSheet.create({
  listContent: {
    backgroundColor: BG,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 16,
  },
  pageHeader: {
    paddingTop: 36,
    paddingBottom: 28,
  },
  eyebrow: {
    fontSize: 10,
    letterSpacing: 4,
    fontWeight: "700",
    marginBottom: 10,
  },
  pageTitle: {
    fontSize: 30,
    fontWeight: "800",
    color: TEXT,
    letterSpacing: -1,
    lineHeight: 44,
  },
  loader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },
  pageSubtitle: {
    fontSize: 14,
    color: MUTED,
    marginTop: 2,
    fontStyle: "italic",
  },
  tabsContainer: {
    marginBottom: 18,
  },
  tabsScroll: {
    gap: 10,
    paddingRight: 8,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: CARD_BG,
    gap: 6,
  },
  tabEmoji: { fontSize: 14 },
  tabText: { fontSize: 13, color: MUTED, fontWeight: "600" },
  activeTabText: { color: BG, fontWeight: "800" }, // Dark text on light button

  bannerWrapper: {
    borderRadius: 20,
    overflow: "hidden",
    aspectRatio: 0.6,
    marginBottom: 18,
    position: "relative",
    // marginHorizontal: 1,
  },
  bannerImage: {
    width: "100%",
    aspectRatio: 0.6,
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(27, 67, 50, 0.25)", // Soft green tint overlay
  },
  bannerContent: { position: "absolute", bottom: 18, left: 18 },
  bannerBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 50,
    marginBottom: 8,
  },
  bannerBadgeText: { color: BG, fontSize: 12, fontWeight: "800" },
  bannerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: WHITE,
    letterSpacing: -0.5,
  },

  detailContainer: { marginBottom: 24 },
  detailScroll: { gap: 12, paddingRight: 8 },
  detailCard: {
    width: 320,
    backgroundColor: CARD_BG,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: BORDER,
    borderTopWidth: 3,
  },
  scrollContent: {
    paddingBottom: 40,
    paddingHorizontal: 18,
  },
  detailCardTitle: {
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 9,
  },
  checkDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  detailText: { fontSize: 13, color: MUTED, flex: 1, lineHeight: 18 },

  sectionLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    gap: 10,
  },
  sectionLabelLine: { flex: 1, height: 1, opacity: 0.4 },
  sectionLabel: { fontSize: 10, letterSpacing: 3, fontWeight: "700" },

  card: {
    width: CARD_WIDTH,
    backgroundColor: CARD_BG,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: BORDER,
  },
  imageContainer: { width: "100%", height: 180, overflow: "hidden" },
  image: { width: "100%", aspectRatio: 0.6 },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.05)",
  },

  cardBody: {
    padding: 10,
    flex: 1, // ✅ important
    justifyContent: "space-between",
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: TEXT,
    marginBottom: 10,
    lineHeight: 18,
  },
  bookBtn: { borderRadius: 10, paddingVertical: 9, alignItems: "center" },
  bookBtnText: { color: BG, fontWeight: "800", fontSize: 13 },
});

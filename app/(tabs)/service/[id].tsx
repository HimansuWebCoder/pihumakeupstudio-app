import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  BackHandler,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import { SafeAreaView } from "react-native-safe-area-context";
import { services } from "../../../data/services";

const { width: SCREEN_W } = Dimensions.get("window");
const RELATED_CARD_W = SCREEN_W * 0.46;

// ─── Design Tokens ────────────────────────────────────────────
const BG = "#edf7f1";
const CARD_BG = "#ffffff";
const SURFACE = "#f4fbf7";
const BORDER = "#c3e6d0";
const GREEN = "#5EA295";
const GREEN_DARK = "#3D7A6C";
const GREEN_LITE = "#d4f0e2";
const TEXT_DARK = "#1a2e22";
const TEXT_MID = "#4a6657";
const TEXT_MUTED = "#93b5a4";
const WHITE = "#ffffff";
const ROW_ALT = "#f7fdf9";

type IncludedItem = string;

type ChildService = {
  name: string;
  price?: string;
  duration?: string;
  includedItems?: IncludedItem[];
};

type SubService = {
  name: string;
  price?: string;
  duration?: string;
  includedItems?: IncludedItem[];
  subServices?: ChildService[]; // 👈 nested
};

export default function ServiceDetail() {
  const tabBarHeight = useBottomTabBarHeight();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const serviceId = Array.isArray(id) ? id[0] : id;
  const service = services.find((item) => item.id === serviceId);
  const [showAll, setShowAll] = useState(false);

  // Related: same category, different id
  const related = services
    .filter((s) => s.category === service?.category && s.id !== serviceId)
    .slice(0, 6);

  useEffect(() => {
    const backAction = () => {
      router.push("/(tabs)/services");
      return true;
    };
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction,
    );
    return () => backHandler.remove();
  }, []);

  if (!service) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Service not found</Text>
      </View>
    );
  }

  const subServices: SubService[] = service.subServices ?? [];
  const hasPackages = subServices.some((s: any) => s.includedItems);
  const SHOW_LIMIT = hasPackages ? subServices.length : 5;
  const visibleSubs = showAll ? subServices : subServices.slice(0, SHOW_LIMIT);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: BG }}>
      <StatusBar barStyle="dark-content" backgroundColor={BG} />
      <Stack.Screen
        options={{
          title: service.title,
          headerStyle: { backgroundColor: BG },
          headerTintColor: GREEN,
          headerTitleStyle: { color: TEXT_DARK, fontWeight: "700" },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          ...styles.scrollContent,
          // paddingBottom: tabBarHeight + 20, // ✅ fix here
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Hero Image ─────────────────────────────────── */}
        <View style={styles.heroWrap}>
          <Image
            source={{ uri: service.image }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={["transparent", "rgba(26,46,34,0.72)"]}
            style={styles.heroGradient}
          />
          {/* Category badge */}
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>{service.category}</Text>
          </View>
          {/* Duration chip on image */}
          <View style={styles.heroDurationChip}>
            <Ionicons name="time-outline" size={12} color={GREEN} />
            <Text style={styles.heroDurationText}>
              {(service as any).duration ?? "Varies"}
            </Text>
          </View>
          {/* Title overlay */}
          <View style={styles.heroTitleWrap}>
            <Text style={styles.heroTitle}>{service.title}</Text>
            <Text style={styles.heroPrice}>
              Starting ₹{service.price.replace("₹", "")}
            </Text>
          </View>
        </View>

        {/* ── Info strip ─────────────────────────────────── */}
        <View style={styles.infoStrip}>
          <View style={styles.infoChip}>
            <Ionicons name="pricetag-outline" size={14} color={GREEN} />
            <Text style={styles.infoChipText}>{service.price}</Text>
          </View>
          <View style={styles.infoSep} />
          <View style={styles.infoChip}>
            <Ionicons name="time-outline" size={14} color={GREEN} />
            <Text style={styles.infoChipText}>
              {(service as any).duration ?? "Varies"}
            </Text>
          </View>
          <View style={styles.infoSep} />
          <View style={styles.infoChip}>
            <Ionicons name="star" size={14} color="#f5a623" />
            <Text style={styles.infoChipText}>Top Rated</Text>
          </View>
        </View>

        {/* ── Description ────────────────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ABOUT THIS SERVICE</Text>
          <Text style={styles.desc}>{service.desc}</Text>
        </View>

        {/* ── Price Menu ─────────────────────────────────── */}
        {subServices.length > 0 && (
          <View style={styles.section}>
            {/* Section header */}
            <View style={styles.menuHeader}>
              <View style={styles.menuHeaderLeft}>
                <Text style={styles.sectionLabel}>PRICE MENU</Text>
                <Text style={styles.menuSubtitle}>
                  {subServices.length} options available
                </Text>
              </View>
              <View style={styles.menuHeaderBadge}>
                <Ionicons name="receipt-outline" size={14} color={GREEN} />
              </View>
            </View>

            {/* If any sub has includedItems, show teal section label (like "Pre-Bridal Service") */}
            {subServices.some((s: any) => s.includedItems) && (
              <View style={styles.packageSectionLabel}>
                <Text style={styles.packageSectionLabelText}>
                  {service.title}
                </Text>
              </View>
            )}

            {/* Price rows */}
            <View style={styles.menuCard}>
              {/* Table header — hide for package-only lists */}
              {!subServices.every((s: any) => s.includedItems) && (
                <View style={styles.tableHead}>
                  <Text style={[styles.tableHeadText, { flex: 1 }]}>
                    Service
                  </Text>
                  <Text
                    style={[
                      styles.tableHeadText,
                      { width: 70, textAlign: "center" },
                    ]}
                  >
                    Time
                  </Text>
                  <Text
                    style={[
                      styles.tableHeadText,
                      { width: 80, textAlign: "right" },
                    ]}
                  >
                    Price
                  </Text>
                </View>
              )}

              {visibleSubs.map((sub: SubService, idx: number) => {
                const hasChildren =
                  sub.subServices && sub.subServices.length > 0;
                const isOpen = openIndex === idx;

                return (
                  <View key={idx}>
                    {/* ── MAIN ROW (Clickable) ── */}
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => {
                        if (!hasChildren) return;

                        setOpenIndex(isOpen ? null : idx);
                      }}
                      style={[
                        styles.tableRow,
                        hasChildren && { backgroundColor: "#eefaf4" },
                      ]}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={styles.subName}>{sub.name}</Text>
                      </View>

                      {sub.duration && (
                        <View style={styles.durationCol}>
                          <Ionicons
                            name="time-outline"
                            size={10}
                            color={TEXT_MUTED}
                          />
                          <Text style={styles.durationVal}>{sub.duration}</Text>
                        </View>
                      )}

                      {sub.price && (
                        <View style={styles.priceTag}>
                          <Text style={styles.priceTagText}>{sub.price}</Text>
                        </View>
                      )}

                      {/* Arrow icon */}
                      {hasChildren && (
                        <Ionicons
                          name={isOpen ? "chevron-up" : "chevron-down"}
                          size={16}
                          color={GREEN}
                          style={{ marginLeft: 6 }}
                        />
                      )}
                    </TouchableOpacity>

                    {/* ── CHILD (Toggle Content) ── */}
                    {hasChildren && isOpen && (
                      <View style={styles.nestedWrapper}>
                        {sub.subServices?.map(
                          (child: ChildService, cIdx: number) => (
                            <View key={cIdx} style={styles.nestedCard}>
                              {/* Child Header */}
                              <View style={styles.packageTopRow}>
                                <Text style={styles.packageName}>
                                  {child.name}
                                </Text>

                                <View style={styles.durationCol}>
                                  <Ionicons
                                    name="time-outline"
                                    size={10}
                                    color={TEXT_MUTED}
                                  />
                                  <Text style={styles.durationVal}>
                                    {child.duration}
                                  </Text>
                                </View>

                                <View style={styles.priceTag}>
                                  <Text style={styles.priceTagText}>
                                    {child.price}
                                  </Text>
                                </View>
                              </View>

                              {/* Included Items */}
                              {child.includedItems && (
                                <>
                                  <View style={styles.packageDivider} />

                                  <View style={styles.packageItemsList}>
                                    {child.includedItems.map((item, iIdx) => (
                                      <View
                                        key={iIdx}
                                        style={styles.packageItemRow}
                                      >
                                        <View style={styles.packageDot} />
                                        <Text style={styles.packageItemText}>
                                          {item}
                                        </Text>
                                      </View>
                                    ))}
                                  </View>
                                </>
                              )}
                            </View>
                          ),
                        )}
                      </View>
                    )}
                  </View>
                );
              })}

              {/* Show more / less */}
              {subServices.length > SHOW_LIMIT && (
                <TouchableOpacity
                  style={styles.showMoreBtn}
                  onPress={() => setShowAll(!showAll)}
                  activeOpacity={0.75}
                >
                  <Text style={styles.showMoreText}>
                    {showAll
                      ? "Show Less ▲"
                      : `Show ${subServices.length - SHOW_LIMIT} More Options ▼`}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}

        {/* ── What's Included ────────────────────────────── */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>WHAT IS INCLUDED</Text>
          <View style={styles.includedCard}>
            {[
              "Professional consultation",
              "Premium quality products",
              "Experienced makeup artist",
              "Touch-up kit provided",
            ].map((item, i) => (
              <View key={i} style={styles.includedRow}>
                <View style={styles.checkCircle}>
                  <Ionicons name="checkmark" size={11} color={WHITE} />
                </View>
                <Text style={styles.includedText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── Book Button ────────────────────────────────── */}
        <View style={styles.bookWrap}>
          <TouchableOpacity
            style={styles.bookBtn}
            activeOpacity={0.85}
            onPress={() =>
              router.push({
                pathname: "/booking",
                params: { service: service.title },
              })
            }
          >
            <LinearGradient
              colors={[GREEN_DARK, GREEN]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.bookGradient}
            >
              <Text style={styles.bookBtnText}>Book This Service</Text>
              <Ionicons name="arrow-forward" size={16} color={WHITE} />
            </LinearGradient>
          </TouchableOpacity>
          <Text style={styles.bookNote}>
            We confirm your slot within 30 minutes
          </Text>
        </View>

        {/* ── Related Services ───────────────────────────── */}
        {related.length > 0 && (
          <View style={styles.section}>
            <View style={styles.relatedHeader}>
              <Text style={styles.sectionLabel}>YOU MAY ALSO LIKE</Text>
              <TouchableOpacity onPress={() => router.push("/(tabs)/services")}>
                <Text style={styles.seeAll}>See All →</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.relatedScroll}
            >
              {related.map((rel) => (
                <Pressable
                  key={rel.id}
                  style={({ pressed }) => [
                    styles.relCard,
                    {
                      opacity: pressed ? 0.88 : 1,
                      transform: [{ scale: pressed ? 0.97 : 1 }],
                    },
                  ]}
                  onPress={() => router.push(`/service/${rel.id}` as any)}
                >
                  {/* Image */}
                  <View style={styles.relImageWrap}>
                    <Image
                      source={{ uri: rel.image }}
                      style={styles.relImage}
                      resizeMode="cover"
                    />
                    <LinearGradient
                      colors={["transparent", "rgba(26,46,34,0.65)"]}
                      style={StyleSheet.absoluteFillObject}
                    />
                    {/* Duration chip */}
                    <View style={styles.relDurationChip}>
                      <Ionicons name="time-outline" size={9} color={WHITE} />
                      <Text style={styles.relDurationText}>
                        {(rel as any).duration ?? "—"}
                      </Text>
                    </View>
                  </View>

                  {/* Info */}
                  <View style={styles.relBody}>
                    <Text style={styles.relTitle} numberOfLines={2}>
                      {rel.title}
                    </Text>
                    <View style={styles.relFooter}>
                      <Text style={styles.relPrice}>{rel.price}</Text>
                      <View style={styles.relBookBtn}>
                        <Text style={styles.relBookText}>Book</Text>
                      </View>
                    </View>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}

        <Text style={styles.tagline}> Beauty is our passion </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG },
  scrollContent: { paddingBottom: 20 },
  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: BG,
  },
  notFoundText: { color: TEXT_MID, fontSize: 16 },

  // ── Hero ──
  heroWrap: {
    width: "100%",
    height: SCREEN_W * 1.1,
    position: "relative",
    overflow: "hidden",
  },
  heroImage: { width: "100%", aspectRatio: 0.68 },
  heroGradient: { ...StyleSheet.absoluteFillObject },
  heroBadge: {
    position: "absolute",
    top: 16,
    right: 16,
    backgroundColor: GREEN,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 50,
  },
  heroBadgeText: {
    color: WHITE,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  heroDurationChip: {
    position: "absolute",
    top: 16,
    left: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: WHITE,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 50,
  },
  heroDurationText: { fontSize: 12, fontWeight: "700", color: GREEN },
  heroTitleWrap: {
    position: "absolute",
    bottom: 22,
    left: 20,
    right: 20,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: WHITE,
    letterSpacing: -0.5,
    lineHeight: 34,
  },
  heroPrice: {
    fontSize: 16,
    fontWeight: "700",
    color: GREEN_LITE,
    marginTop: 6,
    letterSpacing: 0.3,
  },

  // ── Info strip ──
  infoStrip: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: CARD_BG,
    marginHorizontal: 16,
    marginTop: -20,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: GREEN,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
    gap: 8,
    marginBottom: 8,
  },
  infoChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    flex: 1,
    justifyContent: "center",
  },
  infoChipText: { fontSize: 13, fontWeight: "700", color: TEXT_DARK },
  infoSep: { width: 1, height: 20, backgroundColor: BORDER },

  // ── Sections ──
  section: { paddingHorizontal: 16, marginTop: 20 },
  sectionLabel: {
    fontSize: 10,
    letterSpacing: 3,
    fontWeight: "800",
    color: GREEN,
    marginBottom: 10,
  },
  desc: {
    fontSize: 14,
    color: TEXT_MID,
    lineHeight: 22,
  },
  nestedWrapper: {
    paddingHorizontal: 8,
    paddingBottom: 6,
  },

  nestedCard: {
    marginTop: 10,
    padding: 12,
    backgroundColor: "#f7fdf9",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#c3e6d0",
  },

  // ── Price Menu ──
  menuHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  menuHeaderLeft: { gap: 2 },
  menuSubtitle: { fontSize: 12, color: TEXT_MUTED },
  menuHeaderBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: GREEN_LITE,
    alignItems: "center",
    justifyContent: "center",
  },
  menuCard: {
    backgroundColor: CARD_BG,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: GREEN,
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  tableHead: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: GREEN,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  tableHeadText: {
    fontSize: 11,
    fontWeight: "800",
    color: WHITE,
    letterSpacing: 0.5,
  },
  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  tableRowLast: { borderBottomWidth: 0 },
  subName: {
    fontSize: 13,
    fontWeight: "600",
    color: TEXT_DARK,
    lineHeight: 18,
  },
  durationCol: {
    width: 70,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  durationVal: { fontSize: 11, color: TEXT_MUTED, fontWeight: "500" },
  priceTag: {
    width: 80,
    backgroundColor: GREEN,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
    alignItems: "center",
  },
  priceTagText: {
    color: WHITE,
    fontWeight: "800",
    fontSize: 12,
    letterSpacing: 0.2,
  },
  showMoreBtn: {
    paddingVertical: 13,
    alignItems: "center",
    backgroundColor: SURFACE,
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },
  showMoreText: { color: GREEN_DARK, fontWeight: "700", fontSize: 13 },

  // ── Included ──
  includedCard: {
    backgroundColor: CARD_BG,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: BORDER,
    gap: 12,
  },
  includedRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: GREEN,
    alignItems: "center",
    justifyContent: "center",
  },
  includedText: { fontSize: 14, color: TEXT_DARK, fontWeight: "500" },

  // ── Book Button ──
  bookWrap: { paddingHorizontal: 16, marginTop: 24 },
  bookBtn: { borderRadius: 16, overflow: "hidden" },
  bookGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 10,
  },
  bookBtnText: {
    color: WHITE,
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  bookNote: {
    textAlign: "center",
    color: TEXT_MUTED,
    fontSize: 12,
    marginTop: 10,
    letterSpacing: 0.2,
  },

  // ── Related ──
  relatedHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  seeAll: { fontSize: 13, color: GREEN, fontWeight: "700" },
  relatedScroll: { gap: 12, paddingRight: 4 },
  relCard: {
    width: RELATED_CARD_W,
    backgroundColor: CARD_BG,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: GREEN,
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  relImageWrap: {
    width: "100%",
    aspectRatio: 0.6,
    position: "relative",
    overflow: "hidden",
  },
  relImage: { width: "100%", height: "100%" },
  relDurationChip: {
    position: "absolute",
    bottom: 8,
    left: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "rgba(0,0,0,0.45)",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 20,
  },
  relDurationText: { fontSize: 10, color: WHITE, fontWeight: "600" },
  relBody: { padding: 10 },
  relTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: TEXT_DARK,
    lineHeight: 18,
    marginBottom: 8,
  },
  relFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  relPrice: { fontSize: 14, fontWeight: "800", color: GREEN },
  relBookBtn: {
    backgroundColor: GREEN,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  relBookText: { color: WHITE, fontSize: 11, fontWeight: "800" },

  tagline: {
    textAlign: "center",
    color: TEXT_MUTED,
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 28,
    marginBottom: 8,
  },

  // ── Package section label (e.g. "Pre-Bridal Service") ──
  packageSectionLabel: {
    alignSelf: "flex-start",
    backgroundColor: GREEN,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginBottom: 12,
  },
  packageSectionLabelText: {
    color: WHITE,
    fontSize: 15,
    fontWeight: "800",
    fontStyle: "italic",
    letterSpacing: 0.2,
  },

  // ── Package rows (with includedItems) ──
  // Fully standalone — does NOT merge with tableRow to avoid flexDirection conflicts
  tableRowPackage: {
    flexDirection: "column", // column layout for name+items stacking
    alignItems: "stretch", // children fill full width
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  packageTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  packageName: {
    flex: 1,
    fontSize: 12,
    fontWeight: "800",
    color: TEXT_DARK,
    letterSpacing: 0.1,
    lineHeight: 15,
  },
  packageDivider: {
    marginTop: 12,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderStyle: "dashed",
    borderColor: BORDER,
  },
  packageItemsList: {
    gap: 9,
    paddingLeft: 2,
  },
  packageItemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  packageDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: GREEN,
    flexShrink: 0,
  },
  packageItemText: {
    fontSize: 13,
    color: TEXT_MID,
    lineHeight: 20,
    flex: 1,
  },
});

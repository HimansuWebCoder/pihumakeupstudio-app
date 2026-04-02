// import { LinearGradient } from "expo-linear-gradient";
// import React, { useRef } from "react";
// import {
//   Dimensions,
//   FlatList,
//   Image,
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";

// const { width } = Dimensions.get("window");

// //////////////////////////////////////////////////////
// // ✅ PAGE 1 (COVER PAGE - KEEP AS FIRST)
// //////////////////////////////////////////////////////

// function Page1() {
//   return (
//     <LinearGradient colors={["#4FA79D", "#3A8F86"]} style={styles.container}>
//       <View>
//         <Text style={styles.title}>Pihu Makeup</Text>
//         <Text style={styles.title}>Studio & Salon</Text>
//       </View>

//       <Text style={styles.services}>Hair | Skin | Makeup</Text>

//       <View style={styles.circle}>
//         <Image
//           source={require("../../assets/images/logo.png")}
//           style={styles.image}
//         />
//       </View>

//       <Text style={styles.website}>www.pihumakeupstudio.com</Text>
//     </LinearGradient>
//   );
// }

// //////////////////////////////////////////////////////
// // ✅ REUSABLE SERVICE PAGE (VERY IMPORTANT)
// //////////////////////////////////////////////////////
// type ServiceItem = {
//   type?: "section" | "item"; // optional
//   title?: string;
//   name?: string;
//   price?: string;
//   desc?: string;
// };

// type ServicePageProps = {
//   title?: string;
//   image: any; // for require(...) images
//   services: ServiceItem[];
// };

// function ServicePage({ title, image, services }: ServicePageProps) {
//   return (
//     <View style={styles.page}>
//       <ScrollView showsVerticalScrollIndicator={false}>
//         <View style={styles.innerPage}>
//           <Image source={image} style={styles.banner} />

//           <Text style={styles.heading}>{title}</Text>

//           <View style={{ marginTop: 0 }}>
//             {services.map((item, index) => {
//               if (item.type === "section") {
//                 return (
//                   <View key={index} style={styles.sectionTag}>
//                     <Text style={styles.sectionText}>{item.title}</Text>
//                   </View>
//                 );
//               }

//               return (
//                 <View key={index} style={styles.serviceRow}>
//                   <View style={{ flex: 1 }}>
//                     <Text style={styles.serviceText}>{item.name}</Text>
//                     {item.desc && (
//                       <Text style={styles.serviceDesc}>{item.desc}</Text>
//                     )}
//                   </View>

//                   <View style={styles.priceBox}>
//                     <Text style={styles.priceText}>{item.price}</Text>
//                   </View>
//                 </View>
//               );
//             })}
//           </View>
//         </View>
//       </ScrollView>
//     </View>
//   );
// }

// //////////////////////////////////////////////////////
// // ✅ PAGE 2 (CLEANUP)
// //////////////////////////////////////////////////////

// function Page2() {
//   const services = [
//     { name: "Regular Cleanup", price: "₹350/-" },
//     { name: "Moisturizing & Hydrating Cleanup", price: "₹450/-" },
//     { name: "Insta Brightening Cleanup", price: "₹500/-" },
//     { name: "Fair Glow Cleanup", price: "₹600/-" },
//     { name: "Hydra Cleanup", price: "₹1,000/-" },
//   ];

//   return (
//     <ServicePage
//       title="Cleanup"
//       image={require("../../assets/images/cleanup.png")}
//       services={services}
//     />
//   );
// }

// //////////////////////////////////////////////////////
// // ✅ PAGE 3 (MID-FACIAL - YOUR DESIGN)
// //////////////////////////////////////////////////////

// function Page3() {
//   const services: ServiceItem[] = [
//     { type: "section", title: "Basic Facial" },
//     {
//       name: "Fruit Facial",
//       desc: "Our fruit facials nourish and hydrate the skin, gently exfoliate for a smoother texture, and boost antioxidants for a youthful, radiant glow. They also help even skin tone while providing a relaxing, stress-relieving experience.",
//       price: "850/-",
//     },
//     {
//       name: "Diamond Facial",
//       desc: "",
//       price: "₹999/-",
//     },
//     {
//       name: "Gold Facial",
//       desc: "(Instantly Radiants your skin)",
//       price: "₹999/-",
//     },
//   ];

//   return (
//     <ServicePage
//       title="Facial"
//       image={require("../../assets/images/facial.png")}
//       services={services}
//     />
//   );
// }

// function Page4() {
//   const services: ServiceItem[] = [
//      { type: "section", title: "Mid Facial" },
//     {
//       name: "Whitening Facial",
//       desc: "Reduce dark spots, hyperpigmentation, and sun damage to create a more even and uniform skin tone.",
//       price: "₹1200/-",
//     },
//     {
//       name: "Fair Glow Facial",
//       desc: "Brighten the skin, improve skin texture, and provide deep cleansing. Benefits include reducing dark spots and dullness, exfoliating dead skin cells, and hydrating the skin, which leads to a smoother, more radiant, and even-toned complexion.",
//       price: "₹1300/-",
//     },
//     {
//       name: "Wine Facial",
//       desc: "Smooth fine lines and wrinkles rejuvenate the skin.",
//       price: "₹1300/-",
//     },
//     {
//       name: "D-Tan Facial",
//       desc: "Removing sun tan, brightening the complexion, and evening out skin tone by gently exfoliating dead skin cells and fading pigmentation.",
//       price: "₹1400/-",
//     },
//     {
//       name: "Pearl Facial",
//       desc: "Remove Blemmises, brightening the skin.",
//       price: "₹1400/-",
//     },
//   ];

//   return (
//     <ServicePage
//       image={require("../../assets/images/facial.png")}
//       services={services}
//     />
//   );
// }

// //////////////////////////////////////////////////////
// // ✅ MAIN COMPONENT
// //////////////////////////////////////////////////////

// export default function MenuBook() {
//   const flatListRef = useRef<FlatList>(null);

//   const pages = [
//     { id: "1", component: Page1 }, // ✅ first page
//     { id: "2", component: Page2 },
//     { id: "3", component: Page3 },
//     { id: "4", component: Page4 },
//   ];

//   return (
//     <FlatList
//       ref={flatListRef}
//       data={pages}
//       horizontal
//       pagingEnabled
//       showsHorizontalScrollIndicator={false}
//       keyExtractor={(item) => item.id}
//       renderItem={({ item }) => {
//         const Component = item.component;
//         return (
//           <View style={{ width, alignSelf: "flex-start" }}>
//             <Component />
//           </View>
//         );
//       }}
//     />
//   );
// }

// //////////////////////////////////////////////////////
// // ✅ STYLES
// //////////////////////////////////////////////////////

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "space-evenly",
//     paddingVertical: 10,
//   },

//   title: {
//     fontSize: 42,
//     color: "#EAEAEA",
//     fontFamily: "serif",
//     textAlign: "center",
//   },

//   subtitle: {
//     fontSize: 42,
//     color: "#EAEAEA",
//   },

//   services: {
//     fontSize: 18,
//     color: "#EAEAEA",
//     marginTop: 10,
//   },

//   circle: {
//     width: width * 0.8,
//     height: width * 0.8,
//     borderRadius: 999,
//     overflow: "hidden",
//     margin: 10,
//   },

//   image: {
//     width: "100%",
//     height: "100%",
//   },

//   website: {
//     color: "#EAEAEA",
//   },

//   //////////////////////////////////////

//   page: {
//     flex: 1,
//     backgroundColor: "#5FA89E",
//     padding: 0,
//     height: "auto",
//   },
//   sectionTag: {
//     alignSelf: "flex-start",
//     backgroundColor: "#66C5B4",
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//     marginTop: 20,
//     borderRadius: 4,
//   },

//   sectionText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//   },

//   innerPage: {
//     flex: 1,
//     // borderWidth: 2,
//     // borderColor: "#EAEAEA",
//     padding: 10,
//   },

//   banner: {
//     width: "100%",
//     height: 160,
//     resizeMode: "cover",
//     borderRadius: 0,
//   },

//   heading: {
//     fontSize: 40,
//     color: "#EAEAEA",
//     textAlign: "center",
//     // marginVertical: 15,
//     fontFamily: "serif",
//   },

//   serviceRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     borderBottomWidth: 1,
//     borderBottomColor: "#EAEAEA",
//     borderStyle: "dashed",
//     paddingVertical: 12,
//   },

//   serviceText: {
//     color: "#EAEAEA",
//     fontSize: 18,
//   },

//   serviceDesc: {
//     color: "#EAEAEA",
//     fontSize: 10,
//     opacity: 0.9,
//     marginTop: 2,
//     fontStyle: "italic"
//   },

//   priceBox: {
//     backgroundColor: "#66C5B4",
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 6,
//   },

//   priceText: {
//     color: "#fff",
//     fontWeight: "bold",
//   },
// });

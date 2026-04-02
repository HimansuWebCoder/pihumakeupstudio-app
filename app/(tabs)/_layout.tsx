import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Text } from "react-native";
import { globalStyles } from "../../styles/globalStyles";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#5EA295",
        // tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          backgroundColor: "#FFFFFF", // or your BG
          borderTopWidth: 0, // ✅ removes gray line
          elevation: 0, // ✅ removes Android shadow
          shadowColor: "transparent", // ✅ removes iOS shadow
        },

        tabBarBackground: () => null,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          headerStyle: {
            backgroundColor: "#5EA295",
          },

          headerTitleAlign: "center",

          headerTitle: () => (
            <Text
              style={{ fontFamily: "Playfair", fontSize: 30, color: "#ffffff" }}
            >
              Pihu{" "}
              <Text style={{ fontWeight: "bold", color: "#fffc53" }}>
                Makeup Studio
              </Text>
            </Text>
          ),

          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />
      {/* tabHeader */}
      <Tabs.Screen
        name="services"
        options={{
          // title: "Our Services",
          headerShown: false,
          headerStyle: {
            backgroundColor: "#dff5ec", // 🌿 pastel green
          },
          headerTitle: () => (
            <Text style={globalStyles.tabHeader}>Our Services</Text>
          ),
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "cut" : "cut-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="booking"
        options={{
          // title: "Book Now",
          headerShown: false,
          headerStyle: {
            backgroundColor: "#dff5ec", // 🌿 pastel green
          },
          headerTitle: () => (
            <Text style={globalStyles.tabHeader}>Book Now</Text>
          ),
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "calendar" : "calendar-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="contact"
        options={{
          // title: "Contact",
          headerShown: false,
          headerStyle: {
            backgroundColor: "#dff5ec", // 🌿 pastel green
          },
          headerTitle: () => (
            <Text style={globalStyles.tabHeader}>Contact Us</Text>
          ),
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "call" : "call-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="service/[id]"
        options={{
          headerShown: false,
          href: null,
        }}
      />
    </Tabs>
  );
}

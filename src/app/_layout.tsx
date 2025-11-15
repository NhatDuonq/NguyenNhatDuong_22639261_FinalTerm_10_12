import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import "../global.css";
import { Stack, Tabs } from "expo-router";
import { Text } from "react-native";
import { SQLiteProvider } from "expo-sqlite";
import { initTable, seedContacts } from "@/db";

export default function Layout() {
  return (
    <SQLiteProvider
      databaseName="simple_contacts2.db"
      onInit={async (db) => {
        await initTable(db);
        await seedContacts(db);
      }}
    >
      <SafeAreaProvider>
        <SafeAreaView className="flex flex-1 bg-white">
          {/* TITLE */}
          <Text className="text-3xl text-center font-bold py-3">
            Simple Contacts
          </Text>

          {/* ONLY ONE TAB (main screen) */}
          <Tabs
            screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: "purple",
            }}
          >
            <Tabs.Screen
              name="contacts"
              options={{
                tabBarLabel: "Contacts",
                tabBarIcon: ({ color }) => (
                  <Text style={{ color, fontSize: 20 }}>👥</Text>
                ),
              }}
            />
          </Tabs>
        </SafeAreaView>
      </SafeAreaProvider>
    </SQLiteProvider>
  );
}

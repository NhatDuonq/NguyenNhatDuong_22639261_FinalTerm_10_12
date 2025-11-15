import { useEffect, useState } from "react";
import { Text, View, ActivityIndicator, ScrollView } from "react-native";
import { useSQLiteContext } from "expo-sqlite";
import { createContact, getAllContacts } from "@/db";
import { Button } from "react-native-paper";

export default function Index() {
  const db = useSQLiteContext(); // lấy db từ Provider
  const [loading, setLoading] = useState(true);
  const [contacts, setContacts] = useState<any[]>([]);

  // Load danh sách
  const load = async () => {
    setLoading(true);
    const result = await getAllContacts(db);
    setContacts(result);
    setLoading(false);
  };

  // Tạo một contact test
  const addTestContact = async () => {
    await createContact(db, {
      name: "Test User " + Math.floor(Math.random() * 1000),
      phone: "0900000000",
      email: "test@example.com",
    });
    await load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 40 }}>
      <Text style={{ fontSize: 28, fontWeight: "bold", textAlign: "center" }}>
        Test SQLite – Simple Contacts
      </Text>

      {/* LOADING */}
      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      {/* BUTTON */}
      <Button
        mode="contained"
        onPress={addTestContact}
        style={{ marginVertical: 20 }}
      >
        Thêm contact test
      </Button>

      {/* LIST */}
      {contacts.map((c) => (
        <View
          key={c.id}
          style={{
            backgroundColor: "#fff",
            padding: 12,
            marginBottom: 10,
            borderRadius: 8,
            shadowColor: "#000",
            shadowOpacity: 0.1,
            shadowOffset: { width: 0, height: 2 },
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "600" }}>{c.name}</Text>
          <Text>📞 {c.phone}</Text>
          <Text>✉️ {c.email}</Text>
          <Text>⭐ Favorite: {c.favorite}</Text>
        </View>
      ))}

      {contacts.length === 0 && !loading && (
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          Chưa có contact nào.
        </Text>
      )}
    </ScrollView>
  );
}

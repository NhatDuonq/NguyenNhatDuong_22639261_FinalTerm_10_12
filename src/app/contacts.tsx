import { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { useSQLiteContext } from "expo-sqlite";
import { getAllContacts } from "@/db";

export default function ContactsScreen() {
  const db = useSQLiteContext();
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadContacts = async () => {
    setLoading(true);
    const list = await getAllContacts(db);
    setContacts(list);
    setLoading(false);
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const renderItem = ({ item }: any) => (
    <View
      style={{
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 10,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 3,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
      }}
    >
      <View>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.name}</Text>
        <Text style={{ fontSize: 15, color: "#555" }}>
          📞 {item.phone || "Không có số"}
        </Text>
      </View>

      {item.favorite === 1 && (
        <Text style={{ fontSize: 22, color: "orange" }}>★</Text>
      )}
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      {/* LOADING */}
      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      {/* EMPTY STATE */}
      {!loading && contacts.length === 0 && (
        <Text
          style={{
            textAlign: "center",
            marginTop: 30,
            fontSize: 18,
            color: "#888",
          }}
        >
          Chưa có liên hệ nào.
        </Text>
      )}

      {/* LIST */}
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

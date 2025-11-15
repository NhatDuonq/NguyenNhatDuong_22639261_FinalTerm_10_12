import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useSQLiteContext } from "expo-sqlite";
import { getAllContacts, createContact, toggleFavorite } from "@/db";
import ContactFormModal from "@/components/ContactFormModal";

export default function ContactsScreen() {
  const db = useSQLiteContext();

  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);

  const load = async () => {
    setLoading(true);
    const list = await getAllContacts(db);
    setContacts(list);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (data: any) => {
    await createContact(db, data);
    await load();
    setShowModal(false);
  };

  const handleToggleFavorite = async (item: any) => {
    await toggleFavorite(db, item.id, item.favorite);
    await load();
  };

  const renderItem = ({ item }: any) => (
    <View
      style={{
        padding: 15,
        backgroundColor: "white",
        borderRadius: 12,
        marginBottom: 12,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Info */}
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.name}</Text>
        <Text>📞 {item.phone}</Text>
        <Text>✉️ {item.email}</Text>
      </View>

      {/* ★ FAVORITE */}
      <TouchableOpacity
        onPress={() => handleToggleFavorite(item)}
        style={{ paddingHorizontal: 8 }}
      >
        <Text
          style={{
            fontSize: 28,
            color: Number(item.favorite) === 1 ? "orange" : "#bbb",
          }}
        >
          ★
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 12,
        }}
      >
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>
          Danh sách liên hệ
        </Text>

        <TouchableOpacity
          onPress={() => setShowModal(true)}
          style={{
            backgroundColor: "purple",
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: "white", fontSize: 20 }}>+</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" />}

      {!loading && contacts.length === 0 && (
        <Text style={{ textAlign: "center", marginTop: 30, fontSize: 18 }}>
          Chưa có liên hệ nào.
        </Text>
      )}

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />

      <ContactFormModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAdd}
        initialValues={null}
      />
    </View>
  );
}

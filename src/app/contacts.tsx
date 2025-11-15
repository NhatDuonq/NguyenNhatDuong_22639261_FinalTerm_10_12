import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useSQLiteContext } from "expo-sqlite";
import { getAllContacts, createContact } from "@/db";
import ContactFormModal from "../components/ContactFormModal";

export default function ContactsScreen() {
  const db = useSQLiteContext();
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);

  const loadContacts = async () => {
    setLoading(true);
    const list = await getAllContacts(db);
    setContacts(list);
    setLoading(false);
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const handleAdd = async (data: any) => {
    await createContact(db, data);
    await loadContacts();
    setShowModal(false);
  };

  const renderItem = ({ item }: any) => (
    <View
      style={{
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 12,
        marginBottom: 12,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.name}</Text>
        <Text>📞 {item.phone}</Text>
        <Text>✉️ {item.email}</Text>
      </View>

      {/* 🔥 FAVORITE ICON */}
      {Number(item.favorite) === 1 && (
        <Text style={{ fontSize: 26, color: "orange", marginLeft: 10 }}>★</Text>
      )}
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 16 }}>
      {/* HEADER + BUTTON ADD */}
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
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 20 }}>
            +
          </Text>
        </TouchableOpacity>
      </View>

      {/* LOADING */}
      {loading && <ActivityIndicator size="large" />}

      {/* EMPTY */}
      {!loading && contacts.length === 0 && (
        <Text style={{ textAlign: "center", marginTop: 20, fontSize: 18 }}>
          Chưa có liên hệ nào.
        </Text>
      )}

      {/* LIST */}
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={renderItem}
      />

      {/* MODAL */}
      <ContactFormModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAdd}
        initialValues={null}
      />
    </View>
  );
}

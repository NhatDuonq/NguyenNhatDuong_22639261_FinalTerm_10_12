import { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useSQLiteContext } from "expo-sqlite";
import {
  getAllContacts,
  createContact,
  updateContact,
  toggleFavorite,
  deleteContact,
} from "@/db";
import ContactFormModal from "@/components/ContactFormModal";

export default function ContactsScreen() {
  const db = useSQLiteContext();

  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editingContact, setEditingContact] = useState<any>(null);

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
    setShowModal(false);
    await load();
  };

  const handleEdit = async (data: any) => {
    await updateContact(db, { ...data, id: editingContact.id });
    setEditingContact(null);
    setShowModal(false);
    await load();
  };

  const handleToggleFavorite = async (item: any) => {
    await toggleFavorite(db, item.id, item.favorite);
    await load();
  };

  const handleDelete = (item: any) => {
    Alert.alert(
      "Xác nhận xóa",
      `Bạn có chắc muốn xóa liên hệ "${item.name}"?`,
      [
        { text: "Hủy", style: "cancel" },
        {
          text: "Xóa",
          style: "destructive",
          onPress: async () => {
            await deleteContact(db, item.id);
            await load();
          },
        },
      ]
    );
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
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.name}</Text>
        <Text>📞 {item.phone}</Text>
        <Text>✉️ {item.email}</Text>
      </View>

      {/* EDIT */}
      <TouchableOpacity
        onPress={() => {
          setEditingContact(item);
          setShowModal(true);
        }}
        style={{ marginRight: 10 }}
      >
        <Text style={{ color: "blue" }}>Sửa</Text>
      </TouchableOpacity>

      {/* DELETE */}
      <TouchableOpacity
        onPress={() => handleDelete(item)}
        style={{ marginRight: 10 }}
      >
        <Text style={{ color: "red", fontWeight: "bold" }}>Xóa</Text>
      </TouchableOpacity>

      {/* FAVORITE */}
      <TouchableOpacity onPress={() => handleToggleFavorite(item)}>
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
        onClose={() => {
          setShowModal(false);
          setEditingContact(null);
        }}
        onSubmit={editingContact ? handleEdit : handleAdd}
        initialValues={editingContact}
      />
    </View>
  );
}

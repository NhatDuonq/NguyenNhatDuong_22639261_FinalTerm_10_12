import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";

export default function ContactFormModal({
  visible,
  onClose,
  onSubmit,
  initialValues,
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (initialValues) {
      setName(initialValues.name || "");
      setPhone(initialValues.phone || "");
      setEmail(initialValues.email || "");
    } else {
      setName("");
      setPhone("");
      setEmail("");
    }
  }, [initialValues, visible]);

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert("Lỗi", "Tên không được để trống!");
      return;
    }

    if (email && !email.includes("@")) {
      Alert.alert("Lỗi", "Email không hợp lệ (phải chứa @).");
      return;
    }

    onSubmit({ name: name.trim(), phone: phone.trim(), email: email.trim() });
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Thêm liên hệ mới</Text>

          <TextInput
            placeholder="Họ tên (*)"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />
          <TextInput
            placeholder="Số điện thoại"
            value={phone}
            onChangeText={setPhone}
            style={styles.input}
            keyboardType="phone-pad"
          />
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
          />

          {/* BUTTON ROW */}
          <View style={styles.row}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelText}>Hủy</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveText}>Lưu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    padding: 20,
  },
  modalContainer: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 15,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 8,
    marginVertical: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 15,
  },
  cancelBtn: {
    padding: 10,
    marginRight: 10,
  },
  saveBtn: {
    backgroundColor: "#6a0dad",
    padding: 10,
    borderRadius: 8,
  },
  saveText: {
    color: "white",
    fontWeight: "600",
  },
  cancelText: {
    fontWeight: "600",
  },
});

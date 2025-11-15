import { View, Text } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-white px-6">
      <Text className="text-3xl font-bold text-purple-600 mb-4 text-center">
        Thông Tin Sinh Viên
      </Text>

      <View className="bg-purple-100 rounded-xl p-6 w-full max-w-sm shadow">
        <Text className="text-lg font-semibold mb-2">
          👤 Họ và tên:{" "}
          <Text className="font-bold text-purple-700">Nguyễn Nhật Dương</Text>
        </Text>

        <Text className="text-lg font-semibold mb-2">
          🎓 MSSV: <Text className="font-bold text-purple-700">22639261</Text>
        </Text>

        <Text className="text-lg font-semibold mb-2">
          🏫 Lớp: <Text className="font-bold text-purple-700">DHKTPM18B</Text>
        </Text>

        <Text className="text-lg font-semibold">
          📚 Môn:{" "}
          <Text className="font-bold text-purple-700">
            Lập Trình Thiết Bị Di Động
          </Text>
        </Text>
      </View>
    </View>
  );
}

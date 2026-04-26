import "@/global.css";
import { Text, View } from "react-native";
import { Link } from "expo-router";

export default function App() {
    return (
        <View className="flex-1 bg-background px-5 justify-center">

                {/* Heading */}
                <Text className="text-5xl font-black text-center text-rose-600 ">
                    NativeWind
                </Text>
                {/* Buttons */}
                <View className="mt-10 px-5 gap-4">
                    <Link
                        href="/(auth)/sign-in"
                        className="bg-primary rounded-full py-4 text-center text-white font-bold text-lg shadow-md"
                    >
                        Sign In
                    </Link>

                    <Link
                        href="/(auth)/sign-up"
                        className="bg-secondary border border-rose-300 rounded-full py-4 text-center text-rose-600 font-bold text-lg"
                    >
                        Create Account
                    </Link>
                </View>
        </View>
    );
}
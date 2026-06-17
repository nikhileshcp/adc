import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  SafeAreaView,
  Platform,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";

import { loginUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";

const { height } = Dimensions.get("window");

export default function LoginScreen({ navigation }) {
  const { signIn } = useAuth();

  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [secureText, setSecureText] = useState(true);
  const [focusedInput, setFocusedInput] = useState(null);

  async function handleLogin() {
    if (!emailOrUsername || !password) {
      Alert.alert("Missing fields", "Please enter username/email and password.");
      return;
    }

    try {
      setSubmitting(true);
      Keyboard.dismiss();

      const result = await loginUser({
        emailOrUsername,
        password,
      });

      await signIn(result.user);
    } catch (err) {
      console.log("Login error detail:", err);
      const errorMsg = err.response?.data?.detail || err.message || "Something went wrong. Please check your connection.";
      Alert.alert("Login failed", errorMsg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <SafeAreaView style={styles.safeAreaTop} />
        
        {/* Base Gradient background */}
        <LinearGradient
          colors={["#030827", "#030A31"]}
          style={StyleSheet.absoluteFillObject}
        />

        {/* Hero Image area */}
        <View style={styles.imageContainer}>
          <Image
            source={require("../assets/home1.png")}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={["transparent", "#030A31"]}
            style={styles.imageOverlay}
          />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardAvoid}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Header/Logo Container */}
            <View style={styles.headerContainer}>
              <View style={styles.logoContainer}>
                <Text style={styles.logoBold}>AD</Text>
                <Text style={styles.logoRegular}>Chronotype</Text>
              </View>
              <Text style={styles.title}>Welcome back</Text>
              <Text style={styles.subtitle}>
                Login to continue your brain health check.
              </Text>
            </View>

            {/* Form Container */}
            <View style={styles.formContainer}>
              {/* Email/Username Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email or Username</Text>
                <View
                  style={[
                    styles.inputCard,
                    focusedInput === "emailOrUsername" && styles.inputCardFocused,
                  ]}
                >
                  <Feather
                    name="mail"
                    size={20}
                    color={focusedInput === "emailOrUsername" ? "#8a52f3" : "#6c7094"}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter email or username"
                    placeholderTextColor="#6c7094"
                    value={emailOrUsername}
                    onChangeText={setEmailOrUsername}
                    autoCapitalize="none"
                    onFocus={() => setFocusedInput("emailOrUsername")}
                    onBlur={() => setFocusedInput(null)}
                    keyboardType="email-address"
                  />
                </View>
              </View>

              {/* Password Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Password</Text>
                <View
                  style={[
                    styles.inputCard,
                    focusedInput === "password" && styles.inputCardFocused,
                  ]}
                >
                  <Feather
                    name="lock"
                    size={20}
                    color={focusedInput === "password" ? "#8a52f3" : "#6c7094"}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter password"
                    placeholderTextColor="#6c7094"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={secureText}
                    onFocus={() => setFocusedInput("password")}
                    onBlur={() => setFocusedInput(null)}
                  />
                  <TouchableOpacity
                    onPress={() => setSecureText(!secureText)}
                    activeOpacity={0.7}
                    style={styles.eyeIcon}
                  >
                    <Feather
                      name={secureText ? "eye-off" : "eye"}
                      size={20}
                      color="#6c7094"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Login Button */}
              <TouchableOpacity
                style={styles.buttonContainer}
                activeOpacity={0.8}
                onPress={handleLogin}
                disabled={submitting}
              >
                <LinearGradient
                  colors={submitting ? ["#372b66", "#372b66"] : ["#8a52f3", "#6a3be0"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.primaryButton}
                >
                  {submitting ? (
                    <ActivityIndicator color="#ffffff" />
                  ) : (
                    <>
                      <Text style={styles.primaryButtonText}>Login</Text>
                      <Feather name="arrow-right" size={20} color="#fff" />
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>

              {/* Sign Up Link */}
              <TouchableOpacity
                onPress={() => navigation.navigate("Signup")}
                activeOpacity={0.7}
                style={styles.linkContainer}
              >
                <Text style={styles.linkText}>
                  New here? <Text style={styles.linkAccent}>Create an account</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  safeAreaTop: {
    flex: 0,
    backgroundColor: "#030827",
    paddingTop: Platform.OS === "android" ? 25 : 0,
  },
  container: {
    flex: 1,
    backgroundColor: "#030A31",
  },
  imageContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "40%",
    zIndex: -1,
  },
  heroImage: {
    width: "100%",
    height: "100%",
    opacity: 0.35,
  },
  imageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 150,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingTop: height * 0.15,
    paddingBottom: 40,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  logoBold: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#ffffff",
    letterSpacing: -0.5,
  },
  logoRegular: {
    fontSize: 34,
    fontWeight: "600",
    color: "#9a73ef",
    letterSpacing: -0.5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#a0a3b8",
    textAlign: "center",
    lineHeight: 24,
  },
  formContainer: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  inputLabel: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 4,
  },
  inputCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#161b3d",
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "transparent",
    paddingHorizontal: 16,
    height: 56,
  },
  inputCardFocused: {
    borderColor: "#8a52f3",
    backgroundColor: "#181735",
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    color: "#ffffff",
    fontSize: 16,
  },
  eyeIcon: {
    padding: 4,
  },
  buttonContainer: {
    borderRadius: 14,
    overflow: "hidden",
    marginTop: 12,
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 56,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
    marginRight: 8,
  },
  linkContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  linkText: {
    color: "#a0a3b8",
    fontSize: 15,
    fontWeight: "500",
  },
  linkAccent: {
    color: "#9a73ef",
    fontWeight: "bold",
  },
});
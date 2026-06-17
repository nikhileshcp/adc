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

import { signupUser } from "../api/auth";
import { useAuth } from "../context/AuthContext";

const { height } = Dimensions.get("window");

export default function SignupScreen({ navigation }) {
  const { signIn } = useAuth();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [secureText, setSecureText] = useState(true);
  const [focusedInput, setFocusedInput] = useState(null);

  async function handleSignup() {
    if (!firstName || !lastName || !username || !email || !password) {
      Alert.alert("Missing fields", "Please fill all fields.");
      return;
    }

    if (password.length < 8) {
      Alert.alert("Weak password", "Password must be at least 8 characters.");
      return;
    }

    try {
      setSubmitting(true);
      Keyboard.dismiss();

      const result = await signupUser({
        firstName,
        lastName,
        username,
        email,
        password,
      });

      await signIn(result.user);
    } catch (err) {
      console.log("Signup error detail:", err);
      const errorMsg = err.response?.data?.detail || err.message || "Something went wrong. Please check your connection.";
      Alert.alert("Signup failed", errorMsg);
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
              <Text style={styles.title}>Create account</Text>
              <Text style={styles.subtitle}>
                Start your brain health prediction journey.
              </Text>
            </View>

            {/* Form Container */}
            <View style={styles.formContainer}>
              
              {/* First Name Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>First Name</Text>
                <View
                  style={[
                    styles.inputCard,
                    focusedInput === "firstName" && styles.inputCardFocused,
                  ]}
                >
                  <Feather
                    name="user"
                    size={20}
                    color={focusedInput === "firstName" ? "#8a52f3" : "#6c7094"}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter first name"
                    placeholderTextColor="#6c7094"
                    value={firstName}
                    onChangeText={setFirstName}
                    onFocus={() => setFocusedInput("firstName")}
                    onBlur={() => setFocusedInput(null)}
                  />
                </View>
              </View>

              {/* Last Name Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Last Name</Text>
                <View
                  style={[
                    styles.inputCard,
                    focusedInput === "lastName" && styles.inputCardFocused,
                  ]}
                >
                  <Feather
                    name="user"
                    size={20}
                    color={focusedInput === "lastName" ? "#8a52f3" : "#6c7094"}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter last name"
                    placeholderTextColor="#6c7094"
                    value={lastName}
                    onChangeText={setLastName}
                    onFocus={() => setFocusedInput("lastName")}
                    onBlur={() => setFocusedInput(null)}
                  />
                </View>
              </View>

              {/* Username Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Username</Text>
                <View
                  style={[
                    styles.inputCard,
                    focusedInput === "username" && styles.inputCardFocused,
                  ]}
                >
                  <Feather
                    name="at-sign"
                    size={20}
                    color={focusedInput === "username" ? "#8a52f3" : "#6c7094"}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Choose a username"
                    placeholderTextColor="#6c7094"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    onFocus={() => setFocusedInput("username")}
                    onBlur={() => setFocusedInput(null)}
                  />
                </View>
              </View>

              {/* Email Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email Address</Text>
                <View
                  style={[
                    styles.inputCard,
                    focusedInput === "email" && styles.inputCardFocused,
                  ]}
                >
                  <Feather
                    name="mail"
                    size={20}
                    color={focusedInput === "email" ? "#8a52f3" : "#6c7094"}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter email address"
                    placeholderTextColor="#6c7094"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    onFocus={() => setFocusedInput("email")}
                    onBlur={() => setFocusedInput(null)}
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
                    placeholder="Choose a password (min 8 chars)"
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

              {/* Sign Up Button */}
              <TouchableOpacity
                style={styles.buttonContainer}
                activeOpacity={0.8}
                onPress={handleSignup}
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
                      <Text style={styles.primaryButtonText}>Create Account</Text>
                      <Feather name="arrow-right" size={20} color="#fff" />
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>

              {/* Login Link */}
              <TouchableOpacity
                onPress={() => navigation.navigate("Login")}
                activeOpacity={0.7}
                style={styles.linkContainer}
              >
                <Text style={styles.linkText}>
                  Already have an account? <Text style={styles.linkAccent}>Login</Text>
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
    height: "30%",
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
    height: 120,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingTop: height * 0.12,
    paddingBottom: 40,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 28,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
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
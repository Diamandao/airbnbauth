import { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
  SafeAreaView,
  Platform,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Constants from "expo-constants";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(""); // erreurs / infos

  const handleSignIn = async () => {
    // 1) validations UI
    if (!email || !password) {
      setMsg("Veuillez remplir tous les champs");
      return;
    }
    setMsg("");
    setLoading(true);

    try {
      // 2) requête API (fetch = JS de base)
      const res = await fetch(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/log_in",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        }
      );
      const data = await res.json();

      if (data && data.token) {
        alert("Connexion réussie ✅");
        // (Plus tard: on stockera le token et on naviguera)
      } else {
        setMsg("Email ou mot de passe invalide");
      }
    } catch (e) {
      setMsg("Erreur réseau. Réessayez.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContent}
        enableOnAndroid
        extraScrollHeight={20}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo */}
        <Image
          source={require("../assets/airbnb.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Titre */}
        <Text style={styles.title}>Sign in</Text>

        {/* Email */}
        <View style={styles.inputGroup}>
          <TextInput
            style={styles.input}
            placeholder="email"
            placeholderTextColor="#e59aa1"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            returnKeyType="next"
          />
          <View style={styles.underline} />
        </View>

        {/* Password + œil */}
        <View style={styles.inputGroup}>
          <View style={{ position: "relative" }}>
            <TextInput
              style={[styles.input, { paddingRight: 40 }]}
              placeholder="password"
              placeholderTextColor="#e59aa1"
              secureTextEntry={!showPwd}
              value={password}
              onChangeText={setPassword}
              returnKeyType="done"
            />
            <Pressable style={styles.eye} onPress={() => setShowPwd((s) => !s)}>
              <Ionicons
                name={showPwd ? "eye-off" : "eye"}
                size={20}
                color="#ff5a5f"
              />
            </Pressable>
          </View>
          <View style={styles.underline} />
        </View>

        {/* Message d'erreur */}
        {!!msg && <Text style={styles.error}>{msg}</Text>}

        {/* Bouton Sign in */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.btn, loading && { opacity: 0.6 }]}
          onPress={handleSignIn}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#ff5a5f" />
          ) : (
            <Text style={styles.btnText}>Sign in</Text>
          )}
        </TouchableOpacity>

        {/* Lien vers Signup */}
        <Link href="/signup" asChild>
          <Pressable>
            <Text style={styles.register}>No account ? Register</Text>
          </Pressable>
        </Link>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? Constants.statusBarHeight : 0,
  },
  scrollContent: {
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100%",
  },
  logo: { width: 90, height: 90, marginBottom: 10 },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: "#6b6b6b",
    marginBottom: 30,
  },

  inputGroup: { width: "100%", marginBottom: 18 },
  input: {
    fontSize: 16,
    color: "#333",
    paddingVertical: 8,
  },
  underline: {
    height: 2,
    backgroundColor: "#ffb3b6",
    marginTop: 6,
  },
  eye: { position: "absolute", right: 8, top: 10 },

  error: { color: "#ff5a5f", marginBottom: 10 },

  btn: {
    width: 180,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#ff5a5f",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  btnText: { color: "#ff5a5f", fontSize: 16, fontWeight: "600" },

  register: { color: "#8e8e8e" },
});

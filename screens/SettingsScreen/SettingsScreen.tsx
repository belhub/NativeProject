import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { AppButton, AppInput, ScreenScrollView, useAppState } from "../../common";
import { styles } from "./SettingsScreen.styles";

export function SettingsScreen() {
  const { profileName, profileEmail, profileErrors, profileSaved, setProfileName, setProfileEmail, saveProfile } = useAppState();
  const [bugDescription, setBugDescription] = useState("");

  const handleReportBug = () => {
    if (!bugDescription.trim()) {
      Alert.alert("Zgłoszenie błędu", "Opisz problem, aby wysłać zgłoszenie.");
      return;
    }

    Alert.alert("Zgłoszenie błędu", `Dziękujemy za zgłoszenie!\n\nOpis: ${bugDescription.trim()}`);
    setBugDescription("");
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
      <ScreenScrollView>
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <Text style={styles.avatarText}>AN</Text>
          </View>

          <Text style={styles.sectionHeading}>Profil</Text>
          <AppInput value={profileName} onChangeText={setProfileName} placeholder="Imię i nazwisko" />
          {profileErrors.name ? <Text style={styles.errorText}>{profileErrors.name}</Text> : null}

          <AppInput
            value={profileEmail}
            onChangeText={setProfileEmail}
            placeholder="Adres email"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {profileErrors.email ? <Text style={styles.errorText}>{profileErrors.email}</Text> : null}

          <AppButton label="Zapisz profil" onPress={saveProfile} />
          {profileSaved ? <Text style={styles.successText}>Dane profilu zostały zapisane.</Text> : null}
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>Zgłoszenie błędu</Text>
          <Text style={styles.helperText}>Jeśli coś działa nieprawidłowo, opisz problem i prześlij go zespołowi.</Text>
          <View style={styles.bugReportForm}>
            <Text style={styles.bugLabel}>Opisz błąd</Text>
            <AppInput
              value={bugDescription}
              onChangeText={setBugDescription}
              placeholder="Opisz problem..."
              multiline
              numberOfLines={4}
            />
            <AppButton label="Zgłoś błąd" variant="secondary" onPress={handleReportBug} />
          </View>
          <View style={styles.reportBox}>
            <Text style={styles.reportBoxText}>formularz@minirecipe.app</Text>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>O aplikacji</Text>
          <Text style={styles.aboutText}>Wersja aplikacji: 1.0.0</Text>
          <Text style={styles.aboutText}>Autorzy: zespół Mini-Recipe App</Text>
          <Text style={styles.aboutDescription}>
            Prosta i lekka aplikacja do przeglądania przepisów, tworzenia list zakupów i szybkiego zarządzania profilem.
          </Text>
        </View>
      </ScreenScrollView>
    </KeyboardAvoidingView>
  );
}

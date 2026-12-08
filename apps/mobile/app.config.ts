import type { ConfigContext, ExpoConfig } from "expo/config";

// Yalnız Ahmet'in fork'unda. app.json'a dokunmadan ekip projesinin yerine
// kişisel Expo projesini ve kişisel Apple hesabındaki bundle id'yi koyar.
const EXPO_USERNAME = "BURAYA_EXPO_KULLANICI_ADI";
const EAS_PROJECT_ID = "BURAYA_EXPO_PROJE_ID";
const IOS_BUNDLE_ID = "com.ahmetunsal.gunluk";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "Günlük Test",
  slug: config.slug ?? "gunluk",
  owner: EXPO_USERNAME,
  ios: {
    ...config.ios,
    bundleIdentifier: IOS_BUNDLE_ID,
    // Uygulama yalnız HTTPS kullanıyor: TestFlight'ta "Missing Compliance"ta takılmasın.
    config: { ...config.ios?.config, usesNonExemptEncryption: false },
  },
  extra: {
    ...config.extra,
    eas: { ...config.extra?.eas, projectId: EAS_PROJECT_ID },
  },
});

for (const name of ['ORBIT_KEYSTORE', 'ORBIT_STORE_PASSWORD', 'ORBIT_KEY_ALIAS']) {
  if (!process.env[name]) {
    console.error(`Missing ${name}. Use the existing upload key locally, or Android Studio Generate Signed Bundle. See ANDROID-RELEASE.md.`);
    process.exit(1);
  }
}

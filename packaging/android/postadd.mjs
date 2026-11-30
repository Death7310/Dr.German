#!/usr/bin/env node
// Run after `npx cap add android`: adjusts the generated Android project.
//  - microphone permission (the shadowing exercise can record the learner's voice)
//  - signs builds with the keystore in this folder so every build has the same signature
//    (Android refuses to install an update signed with a different key)
import { readFileSync, writeFileSync } from 'node:fs'

const manifestPath = 'android/app/src/main/AndroidManifest.xml'
let m = readFileSync(manifestPath, 'utf8')
for (const perm of ['RECORD_AUDIO', 'MODIFY_AUDIO_SETTINGS']) {
  if (!m.includes(`android.permission.${perm}`)) m = m.replace('</manifest>', `    <uses-permission android:name="android.permission.${perm}" />\n</manifest>`)
}
writeFileSync(manifestPath, m)

const gradlePath = 'android/app/build.gradle'
let g = readFileSync(gradlePath, 'utf8')
if (!g.includes('drgerman.keystore')) {
  g = g.replace(/android\s*\{/, `android {
    signingConfigs {
        drgerman {
            storeFile file('../../drgerman.keystore')
            storePassword 'drgerman'
            keyAlias 'drgerman'
            keyPassword 'drgerman'
        }
    }
    lint {
        checkReleaseBuilds false
        abortOnError false
    }`)
  g = g.replace(/buildTypes\s*\{\s*release\s*\{/, m0 => m0 + '\n            signingConfig signingConfigs.drgerman')
  g = g.replace(/versionName\s+"[^"]*"/, 'versionName "1.0.0"')
  writeFileSync(gradlePath, g)
}
if (!g.includes('signingConfig signingConfigs.drgerman')) { console.error('could not wire the signing config into build.gradle'); process.exit(1) }
console.log('android project patched')

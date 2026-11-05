import { appEnvironmentConfig } from '@sneat/app';
import { IEnvironmentConfig } from '@sneat/core';

// Single environment for template — fail-safe by construction. appEnvironmentConfig
// returns this production config on every deployed domain and the Firebase
// emulator config only on localhost (decided at runtime from the hostname). No
// environment.prod.ts / fileReplacements: a mis-built or mis-deployed bundle can
// never point real users at the emulator.
//
// Reuses the shared sneat production Firebase project (sneat-eur3-1) — template
// shares auth, spaces and Firestore with the rest of the sneat ecosystem.
export const intouchiosAppEnvironmentConfig: IEnvironmentConfig =
  appEnvironmentConfig({
    production: true,
    agents: {},
    firebaseConfig: {
      projectId: 'sneat-eur3-1',
      appId: '1:588648831063:web:303af7e0c5f8a7b10d6b12',
      apiKey: 'AIzaSyCeQu1WC182yD0VHrRm4nHUxVf27fY-MLQ',
      // Redirect sign-in needs a SAME-SITE authDomain: with the shared default
      // (auth.sneat.co) browser storage partitioning makes getRedirectResult()
      // come back empty after Google returns. intouchkeeper.app/__/* is proxied
      // to Firebase by the shared sneat-firebase-auth-proxy Worker (sneat-sites),
      // and the domain is a Firebase authorized domain with
      // https://intouchkeeper.app/__/auth/handler on the OAuth client.
      authDomain: 'intouchkeeper.app',
      messagingSenderId: '588648831063',
      measurementId: 'G-TYBDTV738R',
    },
    // Full-page redirect sign-in is the robust default for a freshly-deployed
    // domain. BaseAppComponent completes it via getRedirectResult().
    signInMethod: 'redirect',
  });

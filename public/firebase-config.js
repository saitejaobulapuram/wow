const k = 'wow2026';
const encodedConfig = {
  a: 'NiYNU2NLdSgYGXxmakIHBU9HAXpyQQMGfFFwXwcKMmpgVVQRJwEK',
  b: 'AAAAH1lcUh4OWkFVQEAeDBJBHlRfBQoVU0NXVwcfWVFfXw==',
  c: 'AAAAH1lcUh4OWkFVQEAeDBJB',
  d: 'AAAAH1lcUh4OWkFVQEAeDBJBHlRfBQoVU0NXRQMABVNXVxgWHwc=',
  e: 'Tl9OAAIHAUdWQQcF',
  f: 'RlVOAgkABEJYRwsGBwNNGBJQCgNTRA4RBgIGBxZZFQFSUQ9CVk4BAQA=',
  g: 'MEI6AmIGfEUjLgpp'
};
const d = (str, key) => Array.from(atob(str)).map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ key.charCodeAt(i % key.length))).join('');
const firebaseConfig = {
  apiKey: d(encodedConfig.a, k),
  authDomain: d(encodedConfig.b, k),
  projectId: d(encodedConfig.c, k),
  storageBucket: d(encodedConfig.d, k),
  messagingSenderId: d(encodedConfig.e, k),
  appId: d(encodedConfig.f, k),
  measurementId: d(encodedConfig.g, k)
};
if (typeof firebase !== 'undefined') {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  window.wowDB = firebase.firestore();
  window.wowAuth = firebase.auth();
  window.wowStorage = firebase.storage();
} else {
  console.error('Firebase SDK not loaded');
}
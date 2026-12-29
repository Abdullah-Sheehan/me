// Firebase connection for the live content and the admin dashboard.
// Paste the values from Firebase console > Project settings > General > Your apps > SDK setup and configuration (Config).
// These values are not secret: security comes from the login and the Firestore rules (see firestore.rules).
// Set it to null and the site simply shows the text in src/content/*.json.
export const firebaseConfig = {
  apiKey: 'AIzaSyAriPUX0HUxshNokTCFwjIfOJlJAP3LQTQ',
  authDomain: 'portfolio-3d81f.firebaseapp.com',
  projectId: 'portfolio-3d81f',
  appId: '1:176191025842:web:66d1df724040fab65f4fab',
}
/* Example:
export const firebaseConfig = {
  apiKey: 'AIza...',
  authDomain: 'your-project.firebaseapp.com',
  projectId: 'your-project',
  appId: '1:123:web:abc',
}
*/

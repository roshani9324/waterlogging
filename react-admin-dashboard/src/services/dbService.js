// a simple wrapper to read latest N readings and push reading
import { db, ref, push, onValue, query, limitToLast } from "../Firebase/firebase";

export function listenLatestReadings(callback, limit = 200) {
  const q = query(ref(db, "drain_readings"), limitToLast(limit));
  return onValue(q, (snapshot) => {
    const val = snapshot.val() || {};
    // convert to array sorted by timestamp
    const arr = Object.entries(val).map(([key, v]) => ({ id: key, ...v })).sort((a,b) => new Date(a.timestamp) - new Date(b.timestamp));
    callback(arr);
  });
}

export function pushReading(reading) {
  // reading example: { location_id, timestamp, water_level_cm, status, depth_cm, location_label }
  return push(ref(db, "drain_readings"), reading);
}

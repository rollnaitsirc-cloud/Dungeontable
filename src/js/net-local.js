export function createEnvelope(type, payload, role = "gm") {
  return {
    v: 1,
    role,
    type,
    ts: Date.now(),
    payload
  };
}

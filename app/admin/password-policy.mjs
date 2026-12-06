export function validAdminSecret(value) {
  return typeof value === "string" && value.length <= 256 && (value.length >= 32 || (value.length >= 10 && /[A-Z]/.test(value) && /[a-z]/.test(value) && /[0-9]/.test(value) && /[^A-Za-z0-9\s]/.test(value)));
}

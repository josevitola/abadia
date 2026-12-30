export function readFormValue(formData: FormData, name: string) {
  return String(formData.get(name) ?? '').trim();
}

export function readOptionalNumber(formData: FormData, name: string) {
  const raw = readFormValue(formData, name);
  return raw ? Number(raw) : null;
}

export function readFormIds(formData: FormData, name: string) {
  return formData.getAll(name).map(String).filter(Boolean);
}

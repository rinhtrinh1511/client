const hexToBytes = hex => {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substr(i, 2), 16);
  }
  return bytes;
};
export const decrypt = async (encryptedData, iv, secretKey = "3243242324324324324324", dataType = "string") => {
  const enc = new TextEncoder();

  // Tạo key material từ secret key
  const keyMaterial = await crypto.subtle.importKey("raw", enc.encode(secretKey), { name: "PBKDF2" }, false, ["deriveBits", "deriveKey"]);

  // Derive key với PBKDF2
  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: enc.encode("salt"),
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-CBC", length: 256 },
    false,
    ["decrypt"]
  );

  // Giải mã dữ liệu
  const decrypted = await crypto.subtle.decrypt({ name: "AES-CBC", iv: hexToBytes(iv) }, key, hexToBytes(encryptedData));

  const decryptedText = new TextDecoder().decode(decrypted);

  // Khôi phục lại kiểu dữ liệu gốc
  switch (dataType) {
    case "null":
      return null;
    case "undefined":
      return undefined;
    case "number":
      return Number(decryptedText);
    case "boolean":
      return decryptedText === "true";
    case "array":
    case "object":
      return JSON.parse(decryptedText);
    case "string":
    default:
      return decryptedText;
  }
};

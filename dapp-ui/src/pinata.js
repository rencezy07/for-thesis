import axios from "axios";

const PINATA_JWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiIxYTYxMTc3Ni0wMzYzLTQwZWEtOGY2NS01NjhkYzI0MTlmMDkiLCJlbWFpbCI6InJlbmNla2llMzM2QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaW5fcG9saWN5Ijp7InJlZ2lvbnMiOlt7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6IkZSQTEifSx7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6Ik5ZQzEifV0sInZlcnNpb24iOjF9LCJtZmFfZW5hYmxlZCI6ZmFsc2UsInN0YXR1cyI6IkFDVElWRSJ9LCJhdXRoZW50aWNhdGlvblR5cGUiOiJzY29wZWRLZXkiLCJzY29wZWRLZXlLZXkiOiI4Y2ZjZDBjYTk5ODk5YTM1Yjg2ZiIsInNjb3BlZEtleVNlY3JldCI6ImU0NmFiOGZhNWE1MzM2MzY3MTliM2EzNWNhMDMyMGE2YTI0YmJkZmFjNDNhZmYyMTJmMjFjMjE0NjAyZWU3MTYiLCJleHAiOjE3ODc3MjExNjh9.O8t0URCD1zSGPlT301EeQp0M5ILAtdDvK7maK08uKAE"; // from Pinata dashboard

// Accepts file and optional metadata object
export const uploadFileToPinata = async (file, metadata = {}) => {
  const url = `https://api.pinata.cloud/pinning/pinFileToIPFS`;

  let data = new FormData();
  data.append("file", file);
  if (Object.keys(metadata).length > 0) {
    data.append(
      "pinataMetadata",
      JSON.stringify({
        name: metadata.fileName || file.name || "Credential.pdf",
        keyvalues: {
          studentName: metadata.studentName || "",
          credentialType: metadata.credentialType || ""
        }
      })
    );
  }

  try {
    const res = await axios.post(url, data, {
      maxContentLength: "Infinity",
      headers: {
        "Content-Type": `multipart/form-data`,
        Authorization: `Bearer ${PINATA_JWT}`,
      },
    });
    return res.data.IpfsHash;
  } catch (error) {
    console.error("Pinata upload error:", error);
    throw error;
  }
};

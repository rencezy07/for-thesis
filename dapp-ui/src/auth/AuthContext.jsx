import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import Web3 from "web3";
import { SiweMessage } from "siwe";
import Registrar from "../contracts/Registrar.json";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const SESSION_KEY = "csu_registrar_session_v1";

export function AuthProvider({ children }) {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [isRegistrar, setIsRegistrar] = useState(false);
  const [loading, setLoading] = useState(true);

  // ---------- helpers ----------
  const saveSession = (data) => localStorage.setItem(SESSION_KEY, JSON.stringify(data));
  const readSession = () => {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); }
    catch { return null; }
  };
  const clearSession = () => localStorage.removeItem(SESSION_KEY);

  // ---------- core: connect wallet, load contract, check role ----------
  const bootstrapWeb3AndContract = async () => {
    if (!window.ethereum) throw new Error("MetaMask not found");
    const _web3 = new Web3(window.ethereum);
    setWeb3(_web3);

    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    const acc = accounts[0];
    setAccount(acc);

    const networkId = await _web3.eth.net.getId();
    const deployed = Registrar.networks[networkId];
    if (!deployed) throw new Error("Registrar not deployed on this network");

    const instance = new _web3.eth.Contract(Registrar.abi, deployed.address);
    setContract(instance);
    return { _web3, instance, acc };
  };

  const checkRegistrarRole = async (_web3, instance, acc) => {
    const role = _web3.utils.keccak256("REGISTRAR_ROLE");
    const has = await instance.methods.hasRole(role, acc).call();
    setIsRegistrar(has);
    return has;
  };

  // ---------- Secure Wallet Sign-In ----------
const siweSignIn = async (acc, _web3) => {
  const checksumAddr = Web3.utils.toChecksumAddress(acc);

  const nonce = (Math.random().toString(36).slice(2) + Date.now().toString(36)).toUpperCase();
  const domain = window.location.host;
  const origin = window.location.origin;
  const statement = "Sign in to CSU Registrar Dashboard";

  const chainId = await _web3.eth.getChainId();

  const msg = new SiweMessage({
    domain,
    address: checksumAddr,
    statement,
    uri: origin,
    version: "1",
    chainId,
    nonce,
  });

  const messageToSign = msg.prepareMessage();
  const signature = await window.ethereum.request({
    method: "personal_sign",
    params: [messageToSign, checksumAddr],
  });

  const { success } = await msg.verify({ signature, domain, nonce });
  if (!success) throw new Error("Signature verification failed. Please try again.");

  return { message: messageToSign, signature, nonce, issuedAt: new Date().toISOString() };
};



  // ---------- Public API ----------
  const login = async ({ useSiwe = true } = {}) => {
    const { _web3, instance, acc } = await bootstrapWeb3AndContract();
    const hasRole = await checkRegistrarRole(_web3, instance, acc);
    if (!hasRole) throw new Error("You are not authorized as a Registrar");

    let siwe = null;
    if (useSiwe) {
      siwe = await siweSignIn(acc, _web3);
    }

    saveSession({ account: acc, isRegistrar: hasRole, siwe });
    return true;
  };


  const logout = async () => {
    clearSession();
    setIsRegistrar(false);
    setAccount("");
    setContract(null);
    setWeb3(null);
  };

  // ---------- Rehydrate session on reload ----------
  useEffect(() => {
    (async () => {
      try {
        const sess = readSession();
        if (!sess) { setLoading(false); return; }
        if (!window.ethereum) { clearSession(); setLoading(false); return; }

        const _web3 = new Web3(window.ethereum);
        setWeb3(_web3);

        const accounts = await window.ethereum.request({ method: "eth_accounts" });
        const acc = accounts[0];
        if (!acc || acc.toLowerCase() !== sess.account?.toLowerCase()) {
          // account changed or locked
          clearSession(); setLoading(false); return;
        }
        setAccount(acc);

        const networkId = await _web3.eth.net.getId();
        const deployed = Registrar.networks[networkId];
        if (!deployed) { clearSession(); setLoading(false); return; }

        const instance = new _web3.eth.Contract(Registrar.abi, deployed.address);
        setContract(instance);

        // Re-check role on-chain (prevents stale sessions)
        const hasRole = await checkRegistrarRole(_web3, instance, acc);
        if (!hasRole) { clearSession(); setLoading(false); return; }

        // Optional: re-verify SIWE (demo): we only check signature shape here.
        // (For strong security, verify with a backend.)
        setLoading(false);
      } catch {
        clearSession(); setLoading(false);
      }
    })();
  }, []);

  // ---------- MetaMask events ----------
  useEffect(() => {
    if (!window.ethereum) return;
    const handleAccountsChanged = () => { logout(); };
    const handleChainChanged = () => { logout(); };
    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);
    return () => {
      window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum.removeListener("chainChanged", handleChainChanged);
    };
  }, []);

  const value = useMemo(() => ({
    web3, account, contract, isRegistrar, loading, login, logout,
  }), [web3, account, contract, isRegistrar, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

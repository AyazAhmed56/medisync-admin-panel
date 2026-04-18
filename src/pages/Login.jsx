import { useState } from "react";
import { auth } from "../firebase/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const ADMIN_EMAIL = "flutterfleet@gmail.com";

  const login = async () => {
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);

      // 🔥 Only allow admin
      if (userCred.user.email !== ADMIN_EMAIL) {
        alert("Access denied: Not admin");
        return;
      }

      localStorage.setItem("isAdmin", "true");
      window.location.href = "/";
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        backgroundColor: "#FAFAFA",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
          padding: "40px 36px",
          width: "100%",
          maxWidth: "380px",
          boxSizing: "border-box",
        }}
      >
        {/* Logo mark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              backgroundColor: "#2E7D32",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: "20px" }}>🌿</span>
          </div>
          <div>
            <p
              style={{
                margin: 0,
                fontSize: "16px",
                fontWeight: "700",
                color: "#212121",
              }}
            >
              Admin Panel
            </p>
            <p style={{ margin: 0, fontSize: "12px", color: "#757575" }}>
              Ayurvedic Healthcare
            </p>
          </div>
        </div>

        <h2
          style={{
            fontSize: "20px",
            fontWeight: "700",
            color: "#212121",
            margin: "0 0 6px 0",
          }}
        >
          Welcome back
        </h2>
        <p style={{ fontSize: "14px", color: "#757575", margin: "0 0 28px 0" }}>
          Sign in to continue to your dashboard
        </p>

        {/* Email */}
        <div style={{ marginBottom: "16px" }}>
          <label
            style={{
              display: "block",
              fontSize: "12px",
              fontWeight: "600",
              color: "#424242",
              marginBottom: "6px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Email
          </label>
          <input
            type="email"
            placeholder="admin@example.com"
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: "8px",
              border: "1.5px solid #E0E0E0",
              fontSize: "14px",
              color: "#212121",
              backgroundColor: "#FFFFFF",
              outline: "none",
              boxSizing: "border-box",
              transition: "border-color 0.15s",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#2E7D32")}
            onBlur={(e) => (e.target.style.borderColor = "#E0E0E0")}
          />
        </div>

        {/* Password */}
        <div style={{ marginBottom: "24px" }}>
          <label
            style={{
              display: "block",
              fontSize: "12px",
              fontWeight: "600",
              color: "#424242",
              marginBottom: "6px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: "8px",
              border: "1.5px solid #E0E0E0",
              fontSize: "14px",
              color: "#212121",
              backgroundColor: "#FFFFFF",
              outline: "none",
              boxSizing: "border-box",
              transition: "border-color 0.15s",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#2E7D32")}
            onBlur={(e) => (e.target.style.borderColor = "#E0E0E0")}
          />
        </div>

        <button
          onClick={login}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#2E7D32",
            color: "#FFFFFF",
            fontSize: "15px",
            fontWeight: "600",
            cursor: "pointer",
            letterSpacing: "0.1px",
            transition: "background-color 0.15s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#1B5E20")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#2E7D32")
          }
        >
          Sign In
        </button>
      </div>
    </div>
  );
}

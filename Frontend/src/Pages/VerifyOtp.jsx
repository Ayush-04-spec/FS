import { useLocation } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
const VerifyOtp = () => {

    const navigate = useNavigate();
  const { state } = useLocation();
  const email = state?.email;

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (otp.length !== 6) {
      setError("Please enter a 6-digit OTP");
      return;
    }
    
    try {
  setLoading(true);

  console.log("Verifying OTP:", otp, email);

  const otpData = { otp, email };

  await api.post(
    "/register",
    otpData
  );

  // success
  navigate("/login");

} catch (err) {
  setError(
    err.response?.data?.message ||
    "Invalid or expired OTP. Please try again."
  );
} finally {
  setLoading(false);
}

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-base)] px-4">
      <div className="card w-full max-w-md mx-auto" data-animate>
        
        {/* Title */}
        <h2 className="section-heading text-center text-[var(--accent-primary)] drop-shadow-[0_0_12px_var(--accent-glow)] mb-4">
          Verify OTP
        </h2>

        {/* Email info */}
        <p className="text-center text-[var(--text-secondary)] mb-6">
          We’ve sent a 6-digit OTP to <br />
          <span className="font-medium text-[var(--text-primary)]">{email}</span>
        </p>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-sm text-center mb-4">
            {error}
          </p>
        )}

        {/* OTP Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            placeholder="Enter OTP"
            className="w-full text-center text-2xl tracking-widest mb-2"
          />

          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        {/* Resend */}
        <div className="text-center mt-6">
          <button
            type="button"
            className="text-[var(--accent-cold)] hover:text-[var(--text-primary)] transition text-sm font-medium"
            onClick={() => console.log("Resend OTP")}
          >
            Resend OTP
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;

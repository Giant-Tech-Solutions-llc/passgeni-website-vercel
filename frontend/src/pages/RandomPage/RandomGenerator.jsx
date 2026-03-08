import React, { useCallback, useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import WaveLoaderInput from "../../components/WaveLoaderInput/WaveLoaderInput";
import {
  showToast,
  toastContainerConfig,
  messages,
} from "../../utils/toastConfig";
import { getRateLimitInfo } from "../../utils/rateLimit";
import "./RandomGenerator.scss";

const PASSWORD_OPTIONS = {
  MIN_LENGTH: 6,
  MAX_LENGTH: 14,
  DEFAULT_LENGTH: 10,
};

const CHAR_SETS = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  special: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

const STRENGTH_LEVELS = {
  WEAK: { level: "weak", color: "text-red-500 bg-red-100" },
  MEDIUM: { level: "medium", color: "text-yellow-500 bg-yellow-100" },
  STRONG: { level: "strong", color: "text-green-500 bg-green-100" },
  VERY_STRONG: {
    level: "very strong",
    color: "text-emerald-500 bg-emerald-100",
  },
  UNBREAKABLE: { level: "unbreakable", color: "text-blue-500 bg-blue-100" },
  UNIQUE: { level: "unique", color: "text-purple-500 bg-purple-100" },
};

// Loader component (ensure you have the corresponding SCSS for .loader)

const PasswordGenerator = () => {
  const [settings, setSettings] = useState({
    length: PASSWORD_OPTIONS.DEFAULT_LENGTH,
    includeNumbers: false,
    includeUppercase: false,
    includeSpecial: false,
    includeMixedCase: false,
  });

  const [passwordData, setPasswordData] = useState({
    value: "",
    strength: STRENGTH_LEVELS.MEDIUM.level,
    copied: false,
  });

  // "fetching" state controls the loader display and disables actions
  const [fetching, setFetching] = useState(false);

  const [rateLimitInfo, setRateLimitInfo] = useState({
    isLimited: false,
    remainingTime: 0,
    count: 0,
  });

  useEffect(() => {
    const intervalId = setInterval(() => {
      const info = getRateLimitInfo();
      setRateLimitInfo((prevInfo) => {
        if (info.remainingTime <= 0 && prevInfo.remainingTime > 0) {
          showToast.success(messages.rateLimitReset);
        }
        return info;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const calculateStrength = useCallback((password) => {
    if (!password) return STRENGTH_LEVELS.WEAK.level;

    const criteria = {
      length: password.length >= 8,
      hasNumbers: /\d/.test(password),
      hasUpper: /[A-Z]/.test(password),
      hasLower: /[a-z]/.test(password),
      hasSpecial: /[^A-Za-z0-9]/.test(password),
    };

    const score = Object.values(criteria).filter(Boolean).length;

    if (score <= 2) return STRENGTH_LEVELS.WEAK.level;
    if (score === 3) return STRENGTH_LEVELS.MEDIUM.level;
    if (score === 4) return STRENGTH_LEVELS.STRONG.level;
    if (score === 5) return STRENGTH_LEVELS.VERY_STRONG.level;
    return STRENGTH_LEVELS.UNBREAKABLE.level;
  }, []);

  const generatePassword = useCallback(
    (updatedSettings = settings, manual = false) => {
      try {
        let chars = CHAR_SETS.lowercase;
        if (updatedSettings.includeNumbers) chars += CHAR_SETS.numbers;
        if (updatedSettings.includeUppercase) chars += CHAR_SETS.uppercase;
        if (updatedSettings.includeSpecial) chars += CHAR_SETS.special;

        const array = new Uint32Array(updatedSettings.length);
        window.crypto.getRandomValues(array);

        const password = Array.from(array)
          .map((x) => chars[x % chars.length])
          .join("");

        setPasswordData({
          value: password,
          strength: calculateStrength(password),
          copied: false,
        });
      } catch (error) {
        showToast.error("Failed to generate password");
      }
    },
    [settings, calculateStrength]
  );

  // Handler for the generate button: shows loader and disables buttons
  const handleGenerate = useCallback(() => {
    if (fetching) return;
    setFetching(true);
    setTimeout(() => {
      try {
        generatePassword(settings, true);
        showToast.success("Password generated");
      } catch (error) {
        showToast.error("Failed to generate password");
      } finally {
        setFetching(false);
      }
    }, 1000);
  }, [fetching, generatePassword, settings]);

  const handleSettingChange = useCallback(
    (key, value) => {
      setSettings((prev) => {
        const updatedSettings = { ...prev, [key]: value };
        generatePassword(updatedSettings);
        return updatedSettings;
      });
    },
    [generatePassword]
  );

  const handleCopy = useCallback(async () => {
    if (!passwordData.value || fetching) return;
    try {
      await navigator.clipboard.writeText(passwordData.value);
      setPasswordData((prev) => ({ ...prev, copied: true }));
      showToast.success(messages.passwordCopied);
      setTimeout(() => {
        setPasswordData((prev) => ({ ...prev, copied: false }));
      }, 2000);
    } catch (error) {
      showToast.error(messages.generateError);
    }
  }, [passwordData.value, fetching]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  return (
    <div className="random-generator">
      <ToastContainer {...toastContainerConfig} />

      <div className="generator-container">
        <header className="generator-header">
          <h1>Generate the Random Password with</h1>
          <h2>
            the <span style={{ color: "#a9d9d0" }}>PassGeni</span> online tool
          </h2>
        </header>

        <section className="password-section">
          <div className="password-container">
            {fetching ? (
              // When fetching, show the loader inside an element with the same styling as the input
              <div className="password-input">
                <WaveLoaderInput />
              </div>
            ) : (
              <input
                type="text"
                value={passwordData.value}
                readOnly
                className="password-input"
                aria-label="Generated password"
              />
            )}
            <div className="password-actions">
              <span
                className={`strength-badge ${
                  STRENGTH_LEVELS[
                    passwordData.strength.toUpperCase().replace(" ", "_")
                  ].color
                }`}
              >
                {passwordData.strength}
              </span>

              <div className="both-btn">
                <img
                  src="/assets/images/generator_btn.png"
                  alt="Generate"
                  className="generate__btn"
                  onClick={fetching ? undefined : handleGenerate}
                  style={{
                    opacity: fetching ? 0.5 : 1,
                    cursor: fetching ? "not-allowed" : "pointer",
                  }}
                  aria-label="Generate new password"
                />

                <img
                  src="/assets/images/copy_btn.png"
                  alt="Copy"
                  className={`copy__btn action-button copy ${
                    passwordData.copied ? "copied" : ""
                  } `}
                  onClick={handleCopy}
                  disabled={fetching}
                  aria-label="Copy password"
                />
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="length-control">
            <input
              id="length-slider"
              type="range"
              min={PASSWORD_OPTIONS.MIN_LENGTH}
              max={PASSWORD_OPTIONS.MAX_LENGTH}
              value={settings.length}
              onChange={(e) =>
                handleSettingChange("length", Number(e.target.value))
              }
              className="length-slider"
            />
            <label htmlFor="length-slider">{settings.length}</label>
          </div>
        </section>

        <section className="options-grid">
          {[
            { key: "includeNumbers", label: "Numbers" },
            { key: "includeUppercase", label: "Uppercase" },
            { key: "includeSpecial", label: "Special Characters" },
            { key: "includeMixedCase", label: "Mixed Case" },
          ].map((option) => (
            <label key={option.key} className="option-label">
              <input
                type="checkbox"
                checked={settings[option.key]}
                onChange={(e) =>
                  handleSettingChange(option.key, e.target.checked)
                }
                aria-label={option.label}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </section>
      </div>
    </div>
  );
};

export default PasswordGenerator;

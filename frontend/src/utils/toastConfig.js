import { toast } from "react-toastify";

export const toastContainerConfig = {
  position: "top-right",
  autoClose: 2000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  progress: undefined,
  theme: "dark",
  className: "custom-toast",
};

// Consistent professional messages
const messages = {
  passwordCopied: "Password copied",
  passwordGenerated: "Password generated",
  rateLimitExceeded: "Rate limit exceeded",
  rateLimitReset: "Rate limit reset",
  generateError: "Generation failed",
};

export const showToast = {
  success: (message) =>
    toast.success(message, {
      className: "success-toast",
      icon: "🔒",
      theme: "dark",
      style: {
        "--toastify-icon-color-success": "#a9d9d0",
      },
      iconTheme: {
        primary: "#a9d9d0",
        secondary: "#002b2b",
      },
    }),
  error: (message) =>
    toast.error(message, {
      className: "error-toast",
      icon: "⚠️",
      theme: "dark",
      style: {
        "--toastify-icon-color-error": "#a9d9d0",
      },
      iconTheme: {
        primary: "#a9d9d0",
        secondary: "#002b2b",
      },
    }),
  warning: (message) =>
    toast.warning(message, {
      className: "warning-toast",
      icon: "⏳",
      theme: "dark",
      style: {
        "--toastify-icon-color-warning": "#a9d9d0",
      },
      iconTheme: {
        primary: "#a9d9d0",
        secondary: "#002b2b",
      },
    }),
};

export { messages };

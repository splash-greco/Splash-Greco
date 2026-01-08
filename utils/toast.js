import toast from "react-hot-toast";

const style = {
  padding: "8px",
  backgroundColor: "#5d6996",
  color: "#eeeeee",
};

export function showToast(message, type = "success", icon = null) {
  const options = { style };

  switch (type) {
    case "success":
      toast.success(message, { ...options });
      break;
    case "error":
      toast.error(message, options);
      break;
    case "info":
      toast(message, { ...options, icon: icon || "ℹ️" }); // Default info icon
      break;
    default:
      toast(message, options);
      break;
  }
}

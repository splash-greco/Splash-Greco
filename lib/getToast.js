import toast from "react-hot-toast";

const style = {
  padding: "8px",
  backgroundColor: "#5d6996",
  color: "#eeeeee",
};

export function getSuccessToast(message) {
  toast.success(message, { style, duration: 3000 });
}

export function getErrorToast(message) {
  toast.error(message, { style });
}

export function getIconToast(message, icon) {
  toast(message, { style, icon });
}

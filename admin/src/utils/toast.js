import { toast } from "react-toastify";

const defaultOptions = {
  position: "top-right",
  autoClose: 4000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
};

const formatMessage = (message, detail) =>
  detail ? `${message} ${detail}` : message;

export const showSuccess = (message, detail) => {
  toast.success(formatMessage(message, detail), defaultOptions);
};

export const showError = (message, detail) => {
  toast.error(formatMessage(message, detail), defaultOptions);
};

export const showWarning = (message, detail) => {
  toast.warning(formatMessage(message, detail), defaultOptions);
};

export const showInfo = (message, detail) => {
  toast.info(formatMessage(message, detail), defaultOptions);
};
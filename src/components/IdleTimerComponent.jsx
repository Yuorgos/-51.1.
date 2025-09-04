import { useIdleTimer } from "react-idle-timer";
import { toast } from "react-toastify";

export default function IdleTimerComponent() {
  const onIdle = () => {
    toast.info("Ви були неактивні 1 хвилину ⏰");
  };

  useIdleTimer({
    timeout: 1000 * 60, // 1 хвилина
    onIdle,
    debounce: 500,
  });

  return null;
}
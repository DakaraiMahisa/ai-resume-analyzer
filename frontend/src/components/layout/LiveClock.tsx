import { useEffect, useState } from "react";

function getCurrentTime() {
  const now = new Date();

  return {
    time: new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(now),

    date: new Intl.DateTimeFormat("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    }).format(now),
  };
}

export function LiveClock() {
  const [currentTime, setCurrentTime] = useState(getCurrentTime);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentTime(getCurrentTime());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="hidden flex-col items-end sm:flex">
      <time className="text-sm font-semibold tabular-nums text-text-primary">
        {currentTime.time}
      </time>

      <span className="text-xs text-text-muted">{currentTime.date}</span>
    </div>
  );
}

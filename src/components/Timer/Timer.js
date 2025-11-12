import { useEffect, useState, useRef } from "react";

export default function Timer(props) {
  const [count, setCount] = useState(0);
  const timerRef = useRef(null); // כאן נשמור את מזהה ה-interval

  useEffect(() => {
    // מנקים את הטיימר הקודם אם קיים
    if (timerRef.current) clearInterval(timerRef.current);

    if (props.number) {
      setCount(props.number); // מאפסים את הספירה
      timerRef.current = setInterval(() => {
        setCount(prev => prev + 1);
      }, 1000);
    }

    // ניקוי אוטומטי כשהקומפוננטה מוסרת
    return () => clearInterval(timerRef.current);
  }, [props.number]);

  return (
    <div className="timer-display">
      <h2>⏱ סטופר</h2>
      <div className="timer-count">{count}</div>
    </div>
  );
}

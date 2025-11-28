import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prevCountdown) => prevCountdown - 1);
    }, 1000);

    const timeout = setTimeout(() => {
      navigate("/");
    }, 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [navigate]);

  return (
    <div>
      <h2>404 Not Found</h2>
      <p>The page you're looking for doesn't exist</p>
      <p>
        <b>You will be redirect to the home page in {countdown}...</b>
      </p>
      <p>
        Or you can always <Link to="/">Go Home Roger!</Link>
      </p>
    </div>
  );
}

export default NotFound;

import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";

const Landing = () => {

  const navigate = useNavigate();

  return (
    <MobileLayout>

      <div className="page-padding">

        <div className="bottom-section">

          <h1 className="heading">Welcome to PopX</h1>

          <p className="subtext">
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit,
          </p>

          <button
            className="primary-btn"
            onClick={() => navigate("/signup")}
          >
            Create Account
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>

        </div>

      </div>

    </MobileLayout>
  );
};

export default Landing;
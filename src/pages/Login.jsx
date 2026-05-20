import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";

const Login = () => {

  const navigate = useNavigate();

  return (
    <MobileLayout>

      <div className="page-padding">

        <h1 className="heading">
          Signin to your <br /> PopX account
        </h1>

        <p className="subtext">
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit,
        </p>

        <div className="input-group">
          <div className="input-wrapper">
            <label className="input-label">Email Address</label>
            <input
              type="email"
              className="input-field"
              placeholder="Enter email address"
            />
          </div>
        </div>

        <div className="input-group">
          <div className="input-wrapper">
            <label className="input-label">Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="Enter password"
            />
          </div>
        </div>

        <button
          className="gray-btn"
          onClick={() => navigate("/profile")}
        >
          Login
        </button>

      </div>

    </MobileLayout>
  );
};

export default Login;
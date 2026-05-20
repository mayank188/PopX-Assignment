import { useNavigate } from "react-router-dom";
import MobileLayout from "../components/MobileLayout";

const Signup = () => {

  const navigate = useNavigate();

  return (
    <MobileLayout>

      <div className="page-padding">

        <h1 className="heading">
          Create your <br /> PopX account
        </h1>

        {[
          "Full Name",
          "Phone number",
          "Email address",
          "Password",
          "Company name",
        ].map((item, index) => (

          <div className="input-group" key={index}>
            <div className="input-wrapper">

              <label className="input-label">
                {item}
              </label>

              <input
                type="text"
                className="input-field"
                placeholder="Marry Doe"
              />

            </div>
          </div>

        ))}

        <div className="input-group">

          <p>Are you an Agency?</p>

          <div className="radio-group">

            <label>
              <input type="radio" name="agency" checked />
              Yes
            </label>

            <label>
              <input type="radio" name="agency" />
              No
            </label>

          </div>

        </div>

        <div className="bottom-section">

          <button
            className="primary-btn"
            onClick={() => navigate("/profile")}
          >
            Create Account
          </button>

        </div>

      </div>

    </MobileLayout>
  );
};

export default Signup;
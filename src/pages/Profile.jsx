import MobileLayout from "../components/MobileLayout";

const Profile = () => {

  return (
    <MobileLayout>

      <div>

        <div className="profile-header">
          Account Settings
        </div>

        <div className="profile-content">

          <div className="profile-info">

            <img
              className="profile-image"
              src="https://i.pravatar.cc/150?img=47"
              alt=""
            />

            <div>

              <div className="profile-name">
                Marry Doe
              </div>

              <div className="profile-email">
                MarryDoe@gmail.com
              </div>

            </div>

          </div>

          <p className="profile-text">
            Lorem Ipsum Dolor Sit Amet,
            Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod
            Tempor Invidunt Ut Labore
            Et Dolore Magna Aliquyam Erat,
            Sed Diam
          </p>

        </div>

      </div>

    </MobileLayout>
  );
};

export default Profile;
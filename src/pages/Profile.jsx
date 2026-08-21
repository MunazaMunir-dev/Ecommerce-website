
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, token } = useAuth();

  const [profile, setProfile] = useState(null);
  const [name, setName] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");

  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // ==========================================
  // FETCH PROFILE
  // ==========================================

  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://https://ecommerce-website-seven-ashen.vercel.app/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch profile"
          );
        }

        setProfile(data.user);
        setName(data.user.name || "");
      } catch (error) {
        console.error("Profile fetch error:", error);
        setProfileError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  // ==========================================
  // UPDATE PROFILE
  // ==========================================

  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    setProfileMessage("");
    setProfileError("");

    if (!name.trim()) {
      setProfileError("Name is required.");
      return;
    }

    try {
      setSavingProfile(true);

      const response = await fetch(
        "http://https://ecommerce-website-seven-ashen.vercel.app/api/auth/profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            name: name.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to update profile"
        );
      }

      setProfile(data.user);

      // Keep localStorage user updated
      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      setProfileMessage(
        "Profile updated successfully!"
      );
    } catch (error) {
      console.error("Profile update error:", error);
      setProfileError(error.message);
    } finally {
      setSavingProfile(false);
    }
  };

  // ==========================================
  // CHANGE PASSWORD
  // ==========================================

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    setPasswordMessage("");
    setPasswordError("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError(
        "Please fill all password fields."
      );
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError(
        "New password must be at least 6 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError(
        "New passwords do not match."
      );
      return;
    }

    try {
      setChangingPassword(true);

      const response = await fetch(
        "http://https://ecommerce-website-seven-ashen.vercel.app/api/auth/change-password",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            currentPassword,
            newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to change password"
        );
      }

      setPasswordMessage(
        "Password changed successfully!"
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error(
        "Password change error:",
        error
      );

      setPasswordError(error.message);
    } finally {
      setChangingPassword(false);
    }
  };

  // ==========================================
  // NOT LOGGED IN
  // ==========================================

  if (!token) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center px-6">
        <div className="text-center">
          <div className="text-6xl mb-5">
            👤
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Please Login
          </h1>

          <p className="text-gray-500 mt-3">
            Login to view your profile.
          </p>

          <Link
            to="/login"
            className="inline-block mt-6 bg-black dark:bg-white text-white dark:text-black px-8 py-3 rounded-xl font-semibold"
          >
            Login
          </Link>
        </div>
      </section>
    );
  }

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center">
        <p className="text-gray-500">
          Loading profile...
        </p>
      </section>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <section className="py-16 bg-white dark:bg-gray-950 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">

        {/* HEADER */}

        <div className="mb-10">
          <p className="text-sm uppercase tracking-widest text-gray-400">
            Account
          </p>

          <h1 className="text-4xl font-bold mt-2 text-gray-900 dark:text-white">
            My Profile
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your personal information and password.
          </p>
        </div>

        {/* PROFILE CARD */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT PROFILE */}

          <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 h-fit">

            <div className="w-24 h-24 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center text-4xl font-bold mx-auto">
              {(
                profile?.name ||
                user?.name ||
                "U"
              )
                .charAt(0)
                .toUpperCase()}
            </div>

            <div className="text-center mt-5">

              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {profile?.name || user?.name}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                {profile?.email || user?.email}
              </p>

              <span className="inline-block mt-4 px-4 py-2 rounded-full bg-white dark:bg-gray-800 text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                {profile?.role || user?.role || "user"}
              </span>

            </div>

          </div>

          {/* RIGHT CONTENT */}

          <div className="lg:col-span-2 space-y-8">

            {/* EDIT PROFILE */}

            <div className="border border-gray-200 dark:border-gray-800 rounded-2xl p-7">

              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Personal Information
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Update your profile name.
              </p>

              <form
                onSubmit={handleProfileUpdate}
                className="mt-6"
              >

                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-black dark:focus:border-white"
                  placeholder="Enter your name"
                />

                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mt-5 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={profile?.email || user?.email || ""}
                  disabled
                  className="w-full border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 text-gray-500 rounded-xl px-4 py-3 cursor-not-allowed"
                />

                {profileError && (
                  <p className="text-red-500 text-sm mt-4">
                    {profileError}
                  </p>
                )}

                {profileMessage && (
                  <p className="text-green-600 text-sm mt-4">
                    {profileMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="mt-5 bg-black dark:bg-white text-white dark:text-black px-7 py-3 rounded-xl font-semibold disabled:opacity-50"
                >
                  {savingProfile
                    ? "Saving..."
                    : "Save Changes"}
                </button>

              </form>

            </div>

            {/* CHANGE PASSWORD */}

            <div className="border border-gray-200 dark:border-gray-800 rounded-2xl p-7">

              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Change Password
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Keep your account secure with a strong password.
              </p>

              <form
                onSubmit={handlePasswordChange}
                className="mt-6 space-y-5"
              >

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Current Password
                  </label>

                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) =>
                      setCurrentPassword(e.target.value)
                    }
                    placeholder="Enter current password"
                    className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-black dark:focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    New Password
                  </label>

                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) =>
                      setNewPassword(e.target.value)
                    }
                    placeholder="Enter new password"
                    className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-black dark:focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Confirm New Password
                  </label>

                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    placeholder="Confirm new password"
                    className="w-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white rounded-xl px-4 py-3 outline-none focus:border-black dark:focus:border-white"
                  />
                </div>

                {passwordError && (
                  <p className="text-red-500 text-sm">
                    {passwordError}
                  </p>
                )}

                {passwordMessage && (
                  <p className="text-green-600 text-sm">
                    {passwordMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={changingPassword}
                  className="bg-black dark:bg-white text-white dark:text-black px-7 py-3 rounded-xl font-semibold disabled:opacity-50"
                >
                  {changingPassword
                    ? "Changing..."
                    : "Change Password"}
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Profile;

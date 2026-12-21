"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import API from "../../../lib/api";
export default function AdminUsers() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [showSelfDeleteModal, setShowSelfDeleteModal] = useState(false);
  const fetchUsers = async (token) => {
    try {
      const response = await API.get("/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(response.data.users || []);

    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (!token || !savedUser) {
      router.push("/login");
      return;
    }

    try {
      const user = JSON.parse(savedUser);

      if (user.role !== "admin") {
        router.push("/dashboard");
        return;
      }

      setCurrentUser(user);
      fetchUsers(token);

    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      router.push("/login");
    }
  }, [router]);

  // Check whether selected user is the logged-in admin
  const handleDeleteClick = (user) => {
    setError("");
    setMessage("");

    const currentId = currentUser?._id || currentUser?.id;
    const selectedId = user._id || user.id;

    if (
      currentId &&
      selectedId &&
      String(currentId) === String(selectedId)
    ) {
      setShowSelfDeleteModal(true);
      return;
    }

    setSelectedUser(user);
  };

  // Confirm citizen account deletion
  const handleDelete = async () => {
    if (!selectedUser) return;

    try {
      setDeleting(true);
      setError("");
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await API.delete(
        `/users/${selectedUser._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers((previousUsers) =>
        previousUsers.filter(
          (user) => user._id !== selectedUser._id
        )
      );

      setMessage(
        response.data.message || "User deleted successfully!"
      );

      setSelectedUser(null);

    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete user."
      );
    } finally {
      setDeleting(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="manageUsersLoading">
        Loading registered users...
      </div>
    );
  }

  return (
    <div className="manageUsersPremium">

      <header className="manageUsersHeader">

        <Link href="/admin/dashboard" className="manageUsersLogo">
          <span className="manageUsersLogoIcon">⌂</span>
          <span>Civic<span>Fix</span></span>
        </Link>

        <nav className="manageUsersNav">
          <Link href="/admin/dashboard">Dashboard</Link>

          <Link href="/admin/reports">Reports</Link>

          <Link
            href="/admin/users"
            className="manageUsersNavActive"
          >
            Users
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="manageUsersLogout"
        >
          Logout <span>↗</span>
        </button>

      </header>

      <main className="manageUsersMain">

        <section className="manageUsersIntro">

          <div>
            <span>ADMINISTRATION / USER MANAGEMENT</span>

            <h1>Manage Users</h1>

            <p>
              View registered members, review account information
              and manage the CivicFix community.
            </p>
          </div>

          <div className="manageUsersIntroIcon">♙</div>

        </section>

        {/* User Statistics */}

        <section className="manageUsersSummary">

          <div className="manageUsersSummaryCard">
            <span className="manageUsersSummaryIcon">♙</span>

            <div>
              <p>Total Registered Users</p>
              <h2>{users.length}</h2>
            </div>
          </div>

          <div className="manageUsersSummaryCard">
            <span className="manageUsersSummaryIcon">✓</span>

            <div>
              <p>Citizen Accounts</p>

              <h2>
                {users.filter(
                  (user) => user.role === "citizen"
                ).length}
              </h2>
            </div>
          </div>

          <div className="manageUsersSummaryCard">
            <span className="manageUsersSummaryIcon">⚙</span>

            <div>
              <p>Administrator Accounts</p>

              <h2>
                {users.filter(
                  (user) => user.role === "admin"
                ).length}
              </h2>
            </div>
          </div>

        </section>

        {/* Registered Users */}

        <section className="manageUsersListSection">

          <div className="manageUsersListHeading">

            <div>
              <span>COMMUNITY MEMBERS</span>
              <h2>Registered Users</h2>
            </div>

            <span className="manageUsersCount">
              {users.length} Members
            </span>

          </div>

          {message && (
            <div className="manageUsersSuccess">
              <span>✓</span> {message}
            </div>
          )}

          {error && (
            <div className="manageUsersError">
              {error}
            </div>
          )}

          {users.length === 0 ? (

            <div className="manageUsersEmpty">
              <span>♙</span>
              <h3>No Users Found</h3>
              <p>There are currently no registered users.</p>
            </div>

          ) : (

            <div className="manageUsersGrid">

              {users.map((user) => {

                const currentId =
                  currentUser?._id || currentUser?.id;

                const isCurrentAdmin =
                  currentId &&
                  String(currentId) === String(user._id);

                return (
                  <article
                    className="manageUserCard"
                    key={user._id}
                  >

                    <div className="manageUserTop">

                      <div className="manageUserAvatar">
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </div>

                      <span
                        className={
                          user.role === "admin"
                            ? "manageUserAdminBadge"
                            : "manageUserCitizenBadge"
                        }
                      >
                        {user.role}
                      </span>

                    </div>

                    <div className="manageUserInfo">
                      <h3>{user.name}</h3>
                      <p>{user.email}</p>
                    </div>

                    <div className="manageUserDetails">

                      <div>
                        <span>ACCOUNT TYPE</span>

                        <p>
                          {user.role === "admin"
                            ? "Administrator"
                            : "Citizen"}
                        </p>
                      </div>

                      <div>
                        <span>JOINED ON</span>

                        <p>
                          {user.createdAt
                            ? new Date(
                                user.createdAt
                              ).toLocaleDateString()
                            : "Not available"}
                        </p>
                      </div>

                    </div>

                    <div className="manageUserCardFooter">

                      <span>
                        {isCurrentAdmin
                          ? "YOUR ADMIN ACCOUNT"
                          : "ACCOUNT MANAGEMENT"}
                      </span>

                      <button
                        onClick={() => handleDeleteClick(user)}
                      >
                        <span>×</span> Delete User
                      </button>

                    </div>

                  </article>
                );
              })}

            </div>

          )}

        </section>

        <Link
          href="/admin/dashboard"
          className="manageUsersBackLink"
        >
          ← Back to Admin Dashboard
        </Link>

        <div className="manageUsersFooter">
          <span>✓</span>
          Managing a stronger and more connected community.
        </div>

      </main>

      {/* Citizen Delete Confirmation Modal */}

      {selectedUser && (

        <div
          className="userModalOverlay"
          onClick={() => {
            if (!deleting) setSelectedUser(null);
          }}
        >

          <div
            className="userModalCard"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="userModalIcon userModalDeleteIcon">
              !
            </div>

            <span className="userModalEyebrow">
              ACCOUNT MANAGEMENT
            </span>

            <h2>Delete User Account?</h2>

            <p>
              Are you sure you want to delete
              <strong> {selectedUser.name}</strong>?
              This action will permanently remove this user account.
            </p>

            <div className="userModalActions">

              <button
                className="userModalCancel"
                onClick={() => setSelectedUser(null)}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                className="userModalConfirm"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Yes, Delete User"}
              </button>

            </div>

          </div>

        </div>

      )}

      {/* Admin Self-Deletion Warning Modal */}

      {showSelfDeleteModal && (

        <div
          className="userModalOverlay"
          onClick={() => setShowSelfDeleteModal(false)}
        >

          <div
            className="userModalCard"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="userModalIcon userModalWarningIcon">
              !
            </div>

            <span className="userModalEyebrow">
              ADMINISTRATOR SECURITY
            </span>

            <h2>Account Deletion Restricted</h2>

            <p>
              You cannot delete your own administrator account
              from the User Management panel.
              This restriction helps protect the administration
              of CivicFix.
            </p>

            <div className="userModalActions">

              <button
                className="userModalOkay"
                onClick={() => setShowSelfDeleteModal(false)}
              >
                Understood
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

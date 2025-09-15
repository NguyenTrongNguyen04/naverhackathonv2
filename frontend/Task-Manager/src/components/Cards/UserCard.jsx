import React, { useState } from "react";
import { LuTrash2 } from "react-icons/lu";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import toast from "react-hot-toast";
import Modal from "../Modal";
import DeleteAlert from "../DeleteAlert";

const UserCard = ({ userInfo, onUserDeleted }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteUser = async () => {
    setIsDeleting(true);
    try {
      await axiosInstance.delete(API_PATHS.USERS.DELETE_USER(userInfo._id));
      toast.success("User deleted successfully");
      setShowDeleteModal(false);
      if (onUserDeleted) {
        onUserDeleted();
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error(error.response?.data?.message || "Failed to delete user");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="user-card p-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={userInfo?.profileImageUrl}
              alt={`Avatar`}
              className="w-12 h-12 rounded-full border-2 border-white"
            />

            <div>
              <p className="text-sm font-medium">{userInfo?.name}</p>
              <p className="text-xs text-gray-500">{userInfo?.email}</p>
            </div>
          </div>

          <button
            onClick={() => setShowDeleteModal(true)}
            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete user"
          >
            <LuTrash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-end gap-3 mt-5">
          <StatCard
            label="Pending"
            count={userInfo?.pendingTasks || 0}
            status="Pending"
          />
          <StatCard
            label="In Progress"
            count={userInfo?.inProgressTasks || 0}
            status="In Progress"
          />
          <StatCard
            label="Completed"
            count={userInfo?.completedTasks || 0}
            status="Completed"
          />
        </div>
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete User"
      >
        <DeleteAlert
          content={`Are you sure you want to delete ${userInfo?.name}? This action cannot be undone.`}
          onDelete={handleDeleteUser}
          isLoading={isDeleting}
        />
      </Modal>
    </>
  );
};

export default UserCard;

const StatCard = ({ label, count, status }) => {

    const getStatusTagColor = () => {
    switch (status) {
      case "In Progress":
        return "text-cyan-500 bg-gray-50";

      case "Completed":
        return "text-indigo-500 bg-gray-50";

      default:
        return "text-violet-500 bg-gray-50";
    }
  };

  return (
    <div
      className={`flex-1 text-[10px] font-medium ${getStatusTagColor()} px-4 py-0.5 rounded `}
    >
      <span className="text-[12px] font-semibold">{count}</span> <br /> {label}
    </div>
  );
};

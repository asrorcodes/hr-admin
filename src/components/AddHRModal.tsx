import { useState, useEffect } from "react";
import { IoMdClose } from "react-icons/io";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { FiUser } from "react-icons/fi";
import { useUsersApi } from "../features/admin/hooks/useUsersApi";
import { keycloakApi } from "../service/keycloakApi";

interface AddHRModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const AddHRModal = ({ open, onClose, onSuccess }: AddHRModalProps) => {
  const { createUser, loading } = useUsersApi();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [roles, setRoles] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    position: "",
    role: "",
    password: "",
    confirmPassword: "",
    permissions: [] as string[],
  });

  useEffect(() => {
    if (open) {
      // Fetch roles when modal opens
      const fetchData = async () => {
        try {
          const rolesData = await keycloakApi.getRoles();
          setRoles(rolesData);
        } catch (err: any) {
          setError("Failed to load roles");
        }
      };
      fetchData();
    }
  }, [open]);

  const handleChange = (field: string, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const formatPhoneNumber = (value: string): string => {
    // Remove all non-digit characters except +
    let cleaned = value.replace(/[^\d+]/g, "");
    
    // Ensure it starts with +998
    if (!cleaned.startsWith("+998")) {
      cleaned = "+998" + cleaned.replace(/^\+?998?/, "");
    }
    
    // Remove +998 prefix for formatting
    const digits = cleaned.replace("+998", "").slice(0, 9);
    
    // Format: xx-xxx-xx-xx
    let formatted = "";
    for (let i = 0; i < digits.length; i++) {
      if (i === 2 || i === 5 || i === 7) {
        formatted += "-";
      }
      formatted += digits[i];
    }
    
    return "+998" + (formatted ? "-" + formatted : "");
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    handleChange("phone", formatted);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check if file is an image
      if (!file.type.startsWith("image/")) {
        setError("Please select an image file");
        return;
      }
      
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size should be less than 5MB");
        return;
      }
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    setError(null);

    // Validation
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.password) {
      setError("Please fill in all required fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!formData.role) {
      setError("Please select a role");
      return;
    }

    if (!formData.position) {
      setError("Please select a position");
      return;
    }

    // Map position to API format
    const positionMap: Record<string, string> = {
      Sales: "SALES",
      Resolver: "RESOLVER",
      HR: "HR",
    };

    // Build permissions array - default to role_user
    const selectedPermissions: string[] = ["role_user"];

    // Clean phone number (remove all non-digit characters except +)
    const cleanPhone = formData.phone.replace(/[^\d+]/g, "");

    try {
      const result = await createUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: cleanPhone,
        password: formData.password,
        status: "ACTIVE",
        position: positionMap[formData.position] || formData.position.toUpperCase(),
        roles: [formData.role],
        permissions: selectedPermissions,
      });

      if (result) {
        onSuccess?.();
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          position: "",
          role: "",
          password: "",
          confirmPassword: "",
          permissions: [],
        });
        setProfileImage(null);
        setError(null);
      }
    } catch (err: any) {
      setError(err?.message || "Failed to create user");
    }
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-300
          ${open ? "bg-black/30 backdrop-blur-sm opacity-100" : "opacity-0 pointer-events-none"}
        `}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`fixed right-0 top-0 h-full w-[500px] bg-white shadow-xl z-50 transition-all duration-500 ease-in-out ${
          open ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200 shrink-0">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Add member</h2>
              <p className="text-sm text-gray-600 mt-1">
                Fill in the employee information. After saving, the employee will appear in the staff list.
              </p>
            </div>
            <IoMdClose
              size={24}
              onClick={onClose}
              className="cursor-pointer text-gray-600 hover:text-black"
            />
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {/* Personal details */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Personal details</h3>
              
              {/* Profile Picture */}
              <div className="flex flex-col items-center mb-4">
                <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center mb-3 overflow-hidden">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FiUser size={40} className="text-gray-400" />
                  )}
                </div>
                <label className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  Upload photo
                </label>
              </div>

              {/* First name */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First name
                </label>
                <input
                  type="text"
                  placeholder="Employee's first name"
                  value={formData.firstName}
                  onChange={(e) => handleChange("firstName", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                />
              </div>

              {/* Last name */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last name
                </label>
                <input
                  type="text"
                  placeholder="Employee's last name"
                  value={formData.lastName}
                  onChange={(e) => handleChange("lastName", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                />
              </div>

              {/* Phone number */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone number
                </label>
                <input
                  type="tel"
                  placeholder="+998-xx-xxx-xx-xx"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  maxLength={17}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">
                  This number will be used to verify their account during the first login
                </p>
              </div>
            </div>

            {/* Staff info */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Staff info</h3>
              
              {/* Position */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Position
                </label>
                <select
                  value={formData.position}
                  onChange={(e) => handleChange("position", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm bg-white"
                >
                  <option value="">Select position</option>
                  <option value="Sales">Sales</option>
                  <option value="Resolver">Resolver</option>
                  <option value="HR">HR</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Select the position for this employee
                </p>
              </div>

              {/* Role */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => handleChange("role", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm bg-white"
                >
                  <option value="">Select role</option>
                  {roles
                    .filter((role) => !role.includes("offline_access") && !role.includes("uma_authorization") && !role.includes("default-roles"))
                    .map((role) => (
                      <option key={role} value={role}>
                        {role.charAt(0).toUpperCase() + role.slice(1)}
                      </option>
                    ))}
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Select the role for this employee
                </p>
              </div>
            </div>

           

            {/* Security */}
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Security</h3>
              
              {/* Password */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter the password"
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleChange("confirmPassword", e.target.value)}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="px-6 py-2 bg-red-50 border-t border-red-200">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Footer */}
          <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-200 shrink-0">
            <button
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading || !formData.firstName || !formData.lastName || !formData.phone || !formData.password || !formData.role || !formData.position}
              className={`px-4 py-2 text-sm rounded-md ${
                loading || !formData.firstName || !formData.lastName || !formData.phone || !formData.password || !formData.role || !formData.position
                  ? "text-gray-400 bg-gray-100 cursor-not-allowed"
                  : "text-white bg-red-500 hover:bg-red-600"
              }`}
            >
              {loading ? "Adding..." : "Add new member"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

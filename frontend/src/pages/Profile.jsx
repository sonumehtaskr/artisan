
// src/pages/Profile.jsx
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { User, Mail, Phone, Lock } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { logout } from '../redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Profile = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        fullName: user?.fullName || '',
        email: user?.email || '',
        phone: user?.phone || '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success('Profile updated successfully!');
        setIsEditing(false);
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
        toast.success('Logged out successfully');
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>

                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 mb-1">
                                {user?.fullName}
                            </h2>
                            <p className="text-gray-500 text-sm capitalize">{user?.role} Account</p>
                        </div>
                        <button
                            onClick={() => setIsEditing(!isEditing)}
                            className="btn btn-secondary"
                        >
                            {isEditing ? 'Cancel' : 'Edit Profile'}
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Full Name
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input pl-10"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input pl-10"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Phone Number
                            </label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    disabled={!isEditing}
                                    className="input pl-10"
                                />
                            </div>
                        </div>

                        {isEditing && (
                            <button type="submit" className="btn btn-primary w-full">
                                Save Changes
                            </button>
                        )}
                    </form>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                        Security
                    </h2>
                    <button className="btn btn-secondary w-full flex items-center justify-center">
                        <Lock className="h-4 w-4 mr-2" />
                        Change Password
                    </button>
                </div>

                <button
                    onClick={handleLogout}
                    className="btn bg-red-600 text-white hover:bg-red-700 w-full"
                >
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Profile;
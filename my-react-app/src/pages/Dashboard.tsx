import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserData } from '../store/slices/userSlice';
import { RootState } from '../store/store';
import { connectSocket } from '../services/socketService';

const Dashboard: React.FC = () => {
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.user.data);

    useEffect(() => {
        dispatch(fetchUserData());
        connectSocket();

        return () => {
            // Clean up socket connection if needed
        };
    }, [dispatch]);

    return (
        <div>
            <h1>User Dashboard</h1>
            {user ? (
                <div>
                    <h2>Welcome, {user.name}!</h2>
                    {/* Display user-specific data and features here */}
                </div>
            ) : (
                <p>Loading user data...</p>
            )}
        </div>
    );
};

export default Dashboard;
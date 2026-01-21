import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const mockUsers = [
    { id: 1, name: 'Muhammed Shafi', email: 'shafi@example.com', phone: '984-612-3456', role: 'Admin' },
    { id: 2, name: 'Ameen Rasheed', email: 'ameen@example.com', phone: '974-563-7890', role: 'User' },
    { id: 3, name: 'Fathima Nisha', email: 'fathima@example.com', phone: '860-654-3210', role: 'Editor' },
    { id: 4, name: 'Anas Rahman', email: 'anas@example.com', phone: '994-755-5555', role: 'User' },
    { id: 5, name: 'Suhail Kader', email: 'suhail@example.com', phone: '904-222-3333', role: 'User' },
    { id: 6, name: 'Nihala Basheer', email: 'nihala@example.com', phone: '954-444-5555', role: 'Viewer' },
    { id: 7, name: 'Shahul Hameed', email: 'shahul@example.com', phone: '906-777-8888', role: 'User' },
    { id: 8, name: 'Aysha Farveen', email: 'aysha@example.com', phone: '812-999-0000', role: 'Moderator' },
    { id: 9, name: 'Riyas Kareem', email: 'riyas@example.com', phone: '755-123-4567', role: 'User' },
    { id: 10, name: 'Hiba Mariyam', email: 'hiba@example.com', phone: '999-888-7777', role: 'Editor' },
];

const UserDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Simulate API fetch
        const foundUser = mockUsers.find(u => u.id === parseInt(id));
        setUser(foundUser);
    }, [id]);

    if (!user) {
        return (
            <div className="animate-[fadeIn_0.5s_ease-out]">
                <div className="text-xl mb-4">User not found...</div>
                <button
                    className="px-6 py-2 rounded-lg border border-border bg-transparent text-text hover:border-primary hover:text-primary transition-all duration-300"
                    onClick={() => navigate('/users')}
                >
                    Back to Users
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-[800px] mx-auto animate-[fadeIn_0.5s_ease-out]">
            <button
                className="mb-8 px-6 py-2 rounded-lg border border-border bg-transparent text-text hover:border-primary hover:text-primary transition-all duration-300"
                onClick={() => navigate('/users')}
            >
                &larr; Back to Users
            </button>
            <div className="bg-card rounded-2xl border border-border overflow-hidden">
                <div className="bg-gradient-to-r from-primary/10 to-transparent p-12 flex flex-col items-center border-b border-border">
                    <div className="w-[100px] h-[100px] rounded-full bg-gradient-to-br from-primary to-[#a5f3fc] flex justify-center items-center font-bold text-5xl text-white mb-4">
                        {user.name.charAt(0)}
                    </div>
                    <h2 className="text-2xl font-bold">{user.name}</h2>
                    <span className="bg-primary/20 text-[#a5f3fc] px-4 py-1 rounded-full text-sm font-semibold mt-2">
                        {user.role}
                    </span>
                </div>
                <div className="p-8 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-8">
                    <div className="mb-2">
                        <label className="block text-text-muted text-sm mb-2">Email</label>
                        <p className="m-0 text-lg font-medium">{user.email}</p>
                    </div>
                    <div className="mb-2">
                        <label className="block text-text-muted text-sm mb-2">Phone</label>
                        <p className="m-0 text-lg font-medium">{user.phone}</p>
                    </div>
                    <div className="mb-2">
                        <label className="block text-text-muted text-sm mb-2">User ID</label>
                        <p className="m-0 text-lg font-medium">{id}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDetail;

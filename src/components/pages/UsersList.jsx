import React from 'react';
import { Link } from 'react-router-dom';

const users = [
    { id: 1, name: 'Muhammed Shafi', email: 'shafi@example.com' },
    { id: 2, name: 'Ameen Rasheed', email: 'ameen@example.com' },
    { id: 3, name: 'Fathima Nisha', email: 'fathima@example.com' },
    { id: 4, name: 'Anas Rahman', email: 'anas@example.com' },
    { id: 5, name: 'Suhail Kader', email: 'suhail@example.com' },
    { id: 6, name: 'Nihala Basheer', email: 'nihala@example.com' },
    { id: 7, name: 'Shahul Hameed', email: 'shahul@example.com' },
    { id: 8, name: 'Aysha Farveen', email: 'aysha@example.com' },
    { id: 9, name: 'Riyas Kareem', email: 'riyas@example.com' },
    { id: 10, name: 'Hiba Mariyam', email: 'hiba@example.com' },
];

const UsersList = () => {
    return (
        <div className="animate-[fadeIn_0.5s_ease-out]">
            <h1 className="text-3xl font-bold mb-8">Users Directory</h1>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6 mt-8">
                {users.map((user) => (
                    <Link to={`/users/${user.id}`} key={user.id} className="no-underline text-inherit block">
                        <div className="bg-card p-6 rounded-xl border border-border flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-[0_4px_12px_rgba(0,0,0,0.2)]">
                            <div className="w-[50px] h-[50px] rounded-full bg-gradient-to-br from-primary to-[#a5f3fc] flex justify-center items-center font-bold text-xl text-white">
                                {user.name.charAt(0)}
                            </div>
                            <div className="flex flex-col text-left">
                                <h3 className="m-0 text-xl font-bold">{user.name}</h3>
                                <p className="mt-1 text-text-muted text-sm m-0">{user.email}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default UsersList;

import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar'; // Keep Navbar for mobile only

const Layout = () => {
    return (
        <div className="min-h-screen dark:bg-stone-900 text-stone-900 dark:text-stone-100 font-sans transition-colors duration-200 flex">
            {/* Sidebar for Desktop */}
            <Sidebar />

            <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
                {/* Navbar for Mobile (hidden on desktop generally, or we can make it sticky top for all if simpler) */}
                {/* Let's hide the desktop navbar contents in Navbar.jsx via CSS or conditional rendering if needed, 
                    but for now, let's keep Navbar as a top mobile bar or simplified header */}
                <div className="md:hidden">
                    <Navbar />
                </div>

                <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;

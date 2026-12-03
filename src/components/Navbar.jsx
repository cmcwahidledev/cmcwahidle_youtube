import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, PlaySquare } from 'lucide-react';

const Navbar = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/?search=${searchTerm}`);
        }
    };

    return (
        <nav className="sticky top-0 z-50 flex items-center justify-between bg-zinc-950 px-4 py-3 text-white border-b border-zinc-800">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
                <PlaySquare className="h-8 w-8 text-red-600" />
                <span>Wahidle <span className="text-red-600">YouTube</span></span>
            </Link>

            <form onSubmit={handleSubmit} className="flex w-full max-w-md items-center">
                <input
                    type="text"
                    placeholder="Raadi muuqaal..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full rounded-l-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-white focus:border-red-500 focus:outline-none"
                />
                <button
                    type="submit"
                    className="rounded-r-full border border-l-0 border-zinc-700 bg-zinc-800 px-5 py-2 hover:bg-zinc-700"
                >
                    <Search className="h-5 w-5 text-zinc-300" />
                </button>
            </form>
        </nav>
    );
};

export default Navbar;
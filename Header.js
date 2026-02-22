function Header({ title }) {
    return (
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8 sticky top-0 z-10 ml-64">
            <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
            <div className="flex items-center gap-4">
                <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
                    <span className="icon-bell text-xl"></span>
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-md border border-gray-200">
                    <span className="icon-git-branch text-gray-500"></span>
                    <span className="text-sm font-medium text-gray-700">main</span>
                </div>
                <button className="btn btn-primary text-sm">
                    <span className="icon-play text-sm"></span>
                    Run Pipeline
                </button>
            </div>
        </header>
    );
}
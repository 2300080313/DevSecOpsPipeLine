function Sidebar({ activeTab, setActiveTab }) {
    const menuItems = [
        { id: 'dashboard', name: 'Overview', icon: 'layout-dashboard' },
        { id: 'pipeline', name: 'Pipelines', icon: 'git-merge' },
        { id: 'security', name: 'Security Center', icon: 'shield-alert' },
        { id: 'artifacts', name: 'Artifacts', icon: 'package' },
        { id: 'settings', name: 'Settings', icon: 'settings' }
    ];

    return (
        <div className="w-64 bg-[var(--sidebar)] text-white flex flex-col h-screen fixed left-0 top-0 z-20">
            <div className="p-6 border-b border-gray-700 flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-500 rounded-md flex items-center justify-center">
                    <span className="icon-shield text-white text-lg"></span>
                </div>
                <h1 className="text-xl font-bold tracking-tight">DevSecOps</h1>
            </div>
            
            <nav className="flex-1 p-4 space-y-1">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                            activeTab === item.id 
                            ? 'bg-indigo-600 text-white' 
                            : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                        }`}
                    >
                        <span className={`icon-${item.icon} text-lg`}></span>
                        {item.name}
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-700">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center">
                        <span className="icon-user text-sm"></span>
                    </div>
                    <div>
                        <p className="text-sm font-medium">Admin User</p>
                        <p className="text-xs text-gray-400">DevOps Engineer</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
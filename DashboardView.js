function DashboardView() {
    // Chart initialization would go here in a useEffect in a real app
    // For now, we simulate the layout
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card p-6 flex items-center gap-4 border-l-4 border-green-500">
                    <div className="p-3 bg-green-100 rounded-full text-green-600">
                        <span className="icon-circle-check text-xl"></span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Passed Builds</p>
                        <h3 className="text-2xl font-bold text-gray-800">1,284</h3>
                    </div>
                </div>
                <div className="card p-6 flex items-center gap-4 border-l-4 border-red-500">
                    <div className="p-3 bg-red-100 rounded-full text-red-600">
                        <span className="icon-x-circle text-xl"></span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Failed Security</p>
                        <h3 className="text-2xl font-bold text-gray-800">12</h3>
                    </div>
                </div>
                <div className="card p-6 flex items-center gap-4 border-l-4 border-blue-500">
                    <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                        <span className="icon-clock text-xl"></span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Avg. Duration</p>
                        <h3 className="text-2xl font-bold text-gray-800">4m 12s</h3>
                    </div>
                </div>
                <div className="card p-6 flex items-center gap-4 border-l-4 border-purple-500">
                    <div className="p-3 bg-purple-100 rounded-full text-purple-600">
                        <span className="icon-shield text-xl"></span>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Risk Score</p>
                        <h3 className="text-2xl font-bold text-gray-800">Low</h3>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Deployment Frequency</h3>
                    <div className="h-64 flex items-end gap-2 px-4 pb-4 border-b border-l border-gray-200">
                        {[40, 65, 30, 85, 55, 90, 70].map((h, i) => (
                            <div key={i} className="flex-1 bg-indigo-500 hover:bg-indigo-600 transition-all rounded-t-sm relative group" style={{height: `${h}%`}}>
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {h} Deploys
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between px-4 mt-2 text-xs text-gray-500">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>

                <div className="card p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Security Vulnerabilities Trend</h3>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="font-medium text-gray-700">Critical</span>
                                <span className="text-red-600 font-bold">4</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2.5">
                                <div className="bg-red-500 h-2.5 rounded-full" style={{width: '15%'}}></div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="font-medium text-gray-700">High</span>
                                <span className="text-orange-600 font-bold">12</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2.5">
                                <div className="bg-orange-500 h-2.5 rounded-full" style={{width: '35%'}}></div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="font-medium text-gray-700">Medium</span>
                                <span className="text-yellow-600 font-bold">28</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2.5">
                                <div className="bg-yellow-500 h-2.5 rounded-full" style={{width: '55%'}}></div>
                            </div>
                        </div>
                        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <h4 className="font-bold text-sm text-gray-800 mb-2">Recent Alerts</h4>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2 text-sm text-gray-600">
                                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                    New critical CVE detected in 'axios'
                                </li>
                                <li className="flex items-center gap-2 text-sm text-gray-600">
                                    <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                                    SAST scan failed on main branch
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
function PipelineView() {
    const [selectedStage, setSelectedStage] = React.useState(null);
    const [stages, setStages] = React.useState(PIPELINE_STAGES);
    const [logs, setLogs] = React.useState(LOGS);

    const handleStageClick = (stage) => {
        setSelectedStage(stage);
    };

    return (
        <div className="space-y-6">
            {/* Pipeline Visualizer Card */}
            <div className="card p-8 overflow-x-auto">
                <h3 className="text-lg font-semibold mb-8 text-gray-800">Pipeline Execution #1042</h3>
                <div className="flex items-start justify-between min-w-[800px] px-4">
                    {stages.map((stage, index) => (
                        <PipelineStage 
                            key={stage.id} 
                            stage={stage} 
                            isLast={index === stages.length - 1} 
                            onClick={handleStageClick}
                        />
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Details / Security Panel */}
                <div className="lg:col-span-2 space-y-6">
                    {selectedStage ? (
                        <div className="card p-6">
                            <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                        <span className={`icon-${selectedStage.icon} text-indigo-500`}></span>
                                        {selectedStage.name} Details
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Status: <span className="font-medium capitalize">{selectedStage.status}</span>
                                    </p>
                                </div>
                                <button onClick={() => setSelectedStage(null)} className="text-gray-400 hover:text-gray-600">
                                    <span className="icon-x text-xl"></span>
                                </button>
                            </div>

                            {/* Render different content based on stage type */}
                            {(selectedStage.id === 'sast' || selectedStage.id === 'deps' || selectedStage.id === 'docker') ? (
                                <SecurityScanDetails 
                                    scanType={selectedStage.name} 
                                    issues={SECURITY_ISSUES[selectedStage.id]} 
                                />
                            ) : selectedStage.id === 'approval' ? (
                                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                                    <span className="icon-lock text-yellow-600 text-3xl mb-3 block mx-auto"></span>
                                    <h4 className="text-lg font-bold text-yellow-800 mb-2">Manual Approval Required</h4>
                                    <p className="text-yellow-700 mb-6 max-w-md mx-auto">
                                        Security scans have found issues that exceed the threshold. 
                                        A manager must approve this deployment to proceed to Production.
                                    </p>
                                    <div className="flex justify-center gap-4">
                                        <button className="btn btn-secondary text-red-600 border-red-200 hover:bg-red-50">Reject</button>
                                        <button className="btn btn-primary bg-yellow-600 hover:bg-yellow-700 border-transparent">Approve & Deploy</button>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-300 h-64 overflow-y-auto">
                                    {logs.map((log, i) => (
                                        <div key={i} className="mb-1">
                                            <span className="text-gray-500 select-none mr-2">{new Date().toLocaleTimeString()}</span>
                                            <span className={log.includes('WARN') ? 'text-yellow-400' : log.includes('SUCCESS') ? 'text-green-400' : 'text-gray-300'}>
                                                {log}
                                            </span>
                                        </div>
                                    ))}
                                    <div className="animate-pulse">_</div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="card p-12 text-center text-gray-400 flex flex-col items-center justify-center h-full min-h-[300px] border-dashed">
                            <span className="icon-mouse-pointer-click text-4xl mb-4 text-gray-300"></span>
                            <p className="text-lg">Select a pipeline stage above to view details</p>
                        </div>
                    )}
                </div>

                {/* Right Summary Column */}
                <div className="space-y-6">
                    <div className="card p-6">
                        <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <span className="icon-activity text-indigo-500"></span>
                            Pipeline Summary
                        </h4>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                <span className="text-sm text-gray-600">Total Duration</span>
                                <span className="font-mono text-sm font-medium">4m 15s</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                <span className="text-sm text-gray-600">Success Rate</span>
                                <span className="font-mono text-sm font-medium text-green-600">98.5%</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                <span className="text-sm text-gray-600">Security Score</span>
                                <span className="font-mono text-sm font-medium text-orange-500">B+</span>
                            </div>
                            <div className="pt-2">
                                <p className="text-xs text-gray-500 mb-2">Vulnerability Distribution</p>
                                <div className="flex h-2 rounded-full overflow-hidden">
                                    <div className="w-[10%] bg-red-500" title="Critical"></div>
                                    <div className="w-[20%] bg-orange-500" title="High"></div>
                                    <div className="w-[30%] bg-yellow-500" title="Medium"></div>
                                    <div className="w-[40%] bg-blue-500" title="Low"></div>
                                </div>
                                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                                    <span>Crit</span>
                                    <span>High</span>
                                    <span>Med</span>
                                    <span>Low</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card p-6 bg-gradient-to-br from-indigo-600 to-indigo-800 text-white border-none">
                        <h4 className="font-bold mb-2 flex items-center gap-2">
                            <span className="icon-zap"></span>
                            DevSecOps Tips
                        </h4>
                        <p className="text-sm text-indigo-100 mb-4">
                            Enable automatic dependency updates to reduce vulnerability exposure window by 40%.
                        </p>
                        <button className="text-xs font-semibold bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded transition-colors w-full">
                            Configure Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
function PipelineStage({ stage, isLast, onClick }) {
    const getStatusColor = (status) => {
        switch(status) {
            case 'completed': return 'border-green-500 text-green-600 bg-green-50';
            case 'failed': return 'border-red-500 text-red-600 bg-red-50';
            case 'in-progress': return 'border-blue-500 text-blue-600 bg-blue-50 animate-pulse';
            default: return 'border-gray-200 text-gray-400 bg-gray-50';
        }
    };

    const getIconColor = (status) => {
         switch(status) {
            case 'completed': return 'text-green-600';
            case 'failed': return 'text-red-600';
            case 'in-progress': return 'text-blue-600';
            default: return 'text-gray-400';
        }
    }

    return (
        <div className="flex items-center flex-1 min-w-[120px]">
            <div 
                className={`relative flex flex-col items-center group cursor-pointer w-full`}
                onClick={() => onClick(stage)}
            >
                {/* Connector Line */}
                {!isLast && (
                    <div className={`absolute top-5 left-1/2 w-full h-0.5 ${stage.status === 'completed' ? 'bg-green-500' : 'bg-gray-200'} -z-10`}></div>
                )}
                
                {/* Node Circle */}
                <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center bg-white z-0 transition-all duration-300 ${getStatusColor(stage.status)}`}>
                    <span className={`icon-${stage.icon} text-lg ${getIconColor(stage.status)}`}></span>
                </div>

                {/* Stage Info */}
                <div className="mt-2 text-center">
                    <p className="text-xs font-semibold text-gray-700 whitespace-nowrap">{stage.name}</p>
                    <p className="text-[10px] text-gray-500">{stage.duration}</p>
                </div>

                {/* Status Indicator */}
                {stage.findings && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full text-white text-[10px] flex items-center justify-center font-bold border-2 border-white">
                        {stage.findings}
                    </div>
                )}
            </div>
        </div>
    );
}
// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-black"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    const [activeTab, setActiveTab] = React.useState('pipeline');

    const renderContent = () => {
        switch(activeTab) {
            case 'pipeline':
                return <PipelineView />;
            case 'dashboard':
                return <DashboardView />;
            case 'security':
                return (
                    <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
                        <span className="icon-lock text-6xl text-gray-200 mb-4 mx-auto block"></span>
                        <h2 className="text-2xl font-bold text-gray-800">Security Center</h2>
                        <p className="text-gray-500 mt-2">Centralized security policies and comprehensive audit logs.</p>
                        <button className="mt-6 btn btn-primary mx-auto">Configure Policies</button>
                    </div>
                );
            default:
                return (
                    <div className="text-center py-20 text-gray-500">
                        <p>This module is under development.</p>
                    </div>
                );
        }
    };

    return (
      <div className="min-h-screen bg-[var(--background)]" data-name="app" data-file="app.js">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <div className="ml-64 min-h-screen flex flex-col">
            <Header title={activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} />
            
            <main className="flex-1 p-8 overflow-y-auto">
                {renderContent()}
            </main>

            <footer className="p-8 text-center text-xs text-gray-400 border-t border-gray-200">
                <p>&copy; 2026 DevSecOps Monitor. Enterprise Edition.</p>
            </footer>
        </div>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
import React from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';
import Button from './Button';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("🚨 [System Breach] Component Error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex flex-col items-center justify-center min-h-[400px] p-8 bg-red-50 dark:bg-red-950/10 border-2 border-dashed border-red-200 dark:border-red-900/30 rounded-[40px] text-center">
                    <div className="p-4 bg-red-600 text-white rounded-2xl shadow-xl shadow-red-500/20 mb-6">
                        <AlertTriangle size={32} />
                    </div>
                    <h2 className="text-2xl font-black text-gray-900 dark:text-white uppercase italic tracking-tight">Component Subsystem Failure</h2>
                    <p className="text-sm text-gray-500 mt-2 max-w-md font-medium">
                        The UI node encountered an unhandled exception. Technical details have been logged for inspection.
                    </p>
                    <div className="mt-8 flex gap-4">
                        <Button
                            variant="primary"
                            className="bg-red-600 hover:bg-red-700 text-white font-black uppercase text-xs tracking-widest px-6 h-11 rounded-xl"
                            onClick={() => window.location.reload()}
                        >
                            <RefreshCcw size={16} className="mr-2" /> Reboot Interface
                        </Button>
                        <Button
                            variant="outline"
                            className="border-gray-200 dark:border-gray-800 font-black uppercase text-xs tracking-widest px-6 h-11 rounded-xl"
                            onClick={() => this.setState({ hasError: false })}
                        >
                            Retry Render
                        </Button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;

import { Component } from "react";

import type {
    ReactNode,
    ErrorInfo,
} from "react";

import { FileWarning } from "lucide-react";

import { useWindowStore } from "../../stores/windowStore";

import ErrorState from "../ui/error/ErrorState";

interface Props {
    children: ReactNode;
    windowId: string;
    isPdf?: boolean;
}

interface State {
    failed: boolean;
}

export default class WindowErrorBoundary extends Component<
    Props,
    State
> {
    state: State = {
        failed: false,
    };

    static getDerivedStateFromError(): State {
        return {
            failed: true,
        };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error("[JulioOS] Error en aplicación:", {
            windowId: this.props.windowId,
            error,
            componentStack: info.componentStack,
        });
    }

    handleRetry = () => {
        this.setState({
            failed: false,
        });
    };

    handleClose = () => {
        useWindowStore
            .getState()
            .closeWindow(this.props.windowId);
    };

    render() {
        if (!this.state.failed) {
            return this.props.children;
        }

        if (this.props.isPdf) {
            return (
                <ErrorState
                    icon={FileWarning}
                    title="No se pudo mostrar el documento"
                    description="El archivo podría no estar disponible, estar dañado o haberse producido un error en el visor."
                    onRetry={this.handleRetry}
                    onClose={this.handleClose}
                />
            );
        }

        return (
            <ErrorState
                title="La aplicación ha dejado de responder"
                description="Se ha producido un error inesperado. Puedes intentar reiniciar la aplicación o cerrar esta ventana."
                onRetry={this.handleRetry}
                onClose={this.handleClose}
            />
        );
    }
}
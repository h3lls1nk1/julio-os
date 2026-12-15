import { Component, type ReactNode } from "react";

type Props = {
    children: ReactNode;
};

type State = {
    failed: boolean;
};

export default class WindowErrorBoundary extends Component<
    Props,
    State
> {
    state = {
        failed: false,
    };

    static getDerivedStateFromError() {
        return {
            failed: true,
        };
    }

    render() {
        if (!this.state.failed) {
            return this.props.children;
        }

        return (
            <div
                role="alert"
                className="grid h-full place-content-center gap-4 p-6 text-center"
            >
                <p>
                    No se pudo mostrar el contenido de esta ventana.
                </p>

                <button
                    type="button"
                    className="cursor-pointer underline"
                    onClick={() => this.setState({ failed: false })}
                >
                    Reintentar
                </button>
            </div>
        );
    }
}
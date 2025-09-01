import React from "react";
import './css/Results.css';

interface ResultsProps {
    data: {
        fertilizante: string;
        frecuencia_fertilizacion: string;
        frecuencia_riego: string;
        nivel_ph: string;
        nivel_humedad: string;
        tipo_suelo: string;
        analisis: string;
    } | null;
    isLoading: boolean;
    error: string | null;
}

const Results: React.FC<ResultsProps> = ({ data, isLoading, error }) => {
    if (isLoading) {
        return (
            <div className="results-container">
                <h2>Análisis</h2>
                <div className="loading">
                    <p>Procesando información...</p>
                    <div className="spinner">⏳</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="results-container">
                <h2>Análisis</h2>
                <div className="error-message">
                    <p>❌ Error al procesar la información:</p>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="results-container">
                <h2>Análisis</h2>
                <div className="no-data">
                    <p>📝 Complete el formulario para ver los resultados</p>
                </div>
            </div>
        );
    }

    return (
        <div className="results-container">
            {data.analisis && (
                <div className="analysis-section">
                    <h2>Análisis</h2>
                    <p className="analysis-text">{data.analisis}</p>
                </div>
            )}
        </div>
    );
};

export default Results;
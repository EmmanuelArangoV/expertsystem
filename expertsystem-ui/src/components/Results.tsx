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
                <h2>Resultados</h2>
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
                <h2>Resultados</h2>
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
                <h2>Resultados</h2>
                <div className="no-data">
                    <p>📝 Complete el formulario para ver los resultados</p>
                </div>
            </div>
        );
    }

    const obtenerNivelFertilizante = (fertilizante: string) => {
        if (fertilizante.includes('A')) return 'BÁSICO';
        if (fertilizante.includes('B')) return 'INTERMEDIO';
        if (fertilizante.includes('C')) return 'AVANZADO';
        return 'NO DETERMINADO';
    };

    const obtenerColorPH = (nivel: string) => {
        switch (nivel.toLowerCase()) {
            case 'acido': return '#ff6b6b';
            case 'neutro': return '#51cf66';
            case 'alcalino': return '#339af0';
            default: return '#666';
        }
    };

    const obtenerColorHumedad = (nivel: string) => {
        switch (nivel.toLowerCase()) {
            case 'baja': return '#ff8787';
            case 'media': return '#ffd43b';
            case 'alta': return '#69db7c';
            default: return '#666';
        }
    };

    const nivelFertilizante = obtenerNivelFertilizante(data.fertilizante);

    return (
        <div className="results-container">
            <h2>📋 Resultados</h2>
            <div className="result-section">
                <span className="result-item">
                    🌱 Necesitas un fertilizante nivel <strong>{nivelFertilizante}</strong>
                </span>
                <span className="result-item">
                    🧪 Fertilizante recomendado: <strong>{data.fertilizante}</strong>
                </span>
                <span className="result-item">
                    📅 Se recomienda fertilizar <strong>{data.frecuencia_fertilizacion}</strong>
                </span>
                <span className="result-item">
                    💧 Mantener riego de agua <strong>{data.frecuencia_riego}</strong>
                </span>
            </div>

            <div className="soil-characteristics">
                <h3>🏔️ Características del suelo</h3>
                <div className="characteristics-grid">
                    <span className="characteristic-item">
                        🧪 El pH de la tierra es{' '}
                        <strong style={{ color: obtenerColorPH(data.nivel_ph) }}>
                            {data.nivel_ph}
                        </strong>
                    </span>
                    <span className="characteristic-item">
                        💧 La humedad de la tierra es{' '}
                        <strong style={{ color: obtenerColorHumedad(data.nivel_humedad) }}>
                            {data.nivel_humedad}
                        </strong>
                    </span>
                    <span className="characteristic-item">
                        🌍 El tipo de suelo es <strong>{data.tipo_suelo}</strong>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Results;
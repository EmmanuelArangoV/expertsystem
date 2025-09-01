import React, { useState } from 'react';
import './App.css';
import Form from "./components/Form";
import Analysis from "./components/Analysis";
import Results from "./components/Results";

interface ApiResponse {
    fertilizante: string;
    frecuencia_fertilizacion: string;
    frecuencia_riego: string;
    nivel_ph: string;
    nivel_humedad: string;
    tipo_suelo: string;
    analisis: string;
}

function App() {
    const [resultados, setResultados] = useState<ApiResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const API_URL = 'http://localhost:8000';

    const handleFormSubmit = async (formData: any) => {
        setIsLoading(true);
        setError(null);

        try {
            console.log('Enviando datos:', formData);

            const response = await fetch(`${API_URL}/recomendar_fertilizante`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            console.log('Status de respuesta:', response.status);

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || `Error ${response.status}: ${response.statusText}`);
            }

            const data: ApiResponse = await response.json();
            console.log('Datos recibidos:', data);

            setResultados(data);

        } catch (err) {
            console.error('Error completo:', err);

            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Error desconocido al procesar la solicitud');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="app-container">
            <div className="header">
                <h2>Encuentra el fertilizante adecuado (Sistema Experto)</h2>
            </div>
            <div className="main-layout-row">
                <Form
                    onSubmit={handleFormSubmit}
                    isLoading={isLoading}
                />

                <Results
                    data={resultados}
                    isLoading={isLoading}
                    error={error}
                />

                <Analysis
                    data={resultados}
                    isLoading={isLoading}
                    error={error}
                />


            </div>
        </div>
    );
}

export default App;
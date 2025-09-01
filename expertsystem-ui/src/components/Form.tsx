import React, { useState } from "react";
import './css/Form.css';

interface FormProps {
    onSubmit: (data: any) => void;
    isLoading: boolean;
}

const Form: React.FC<FormProps> = ({ onSubmit, isLoading }) => {
    const [formData, setFormData] = useState({
        tipo_suelo: '',
        ph_valor: '',
        humedad_valor: ''
    });

    const [errors, setErrors] = useState({
        tipo_suelo: '',
        ph_valor: '',
        humedad_valor: ''
    });

    const validateForm = () => {
        const newErrors = {
            tipo_suelo: '',
            ph_valor: '',
            humedad_valor: ''
        };

        // Validar tipo de suelo
        if (!formData.tipo_suelo) {
            newErrors.tipo_suelo = 'Debe seleccionar un tipo de suelo';
        }

        // Validar pH
        const phValue = parseFloat(formData.ph_valor);
        if (!formData.ph_valor) {
            newErrors.ph_valor = 'El pH es obligatorio';
        } else if (isNaN(phValue) || phValue < 0 || phValue > 14) {
            newErrors.ph_valor = 'El pH debe ser un número entre 0 y 14';
        }

        // Validar humedad
        const humedadValue = parseFloat(formData.humedad_valor);
        if (!formData.humedad_valor) {
            newErrors.humedad_valor = 'La humedad es obligatoria';
        } else if (isNaN(humedadValue) || humedadValue < 0 || humedadValue > 100) {
            newErrors.humedad_valor = 'La humedad debe ser un número entre 0 y 100';
        }

        setErrors(newErrors);
        return !Object.values(newErrors).some(error => error !== '');
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Limpiar error cuando el usuario empiece a escribir
        if (errors[name as keyof typeof errors]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (validateForm()) {
            // Capitalizar el tipo de suelo para que coincida con la API
            const dataToSend = {
                tipo_suelo: formData.tipo_suelo.charAt(0).toUpperCase() + formData.tipo_suelo.slice(1),
                ph_valor: parseFloat(formData.ph_valor),
                humedad_valor: parseFloat(formData.humedad_valor)
            };

            onSubmit(dataToSend);
        }
    };

    return (
        <div className="wrapper">
            <form onSubmit={handleSubmit}>
                <h2>Llena los valores</h2>

                <div className="input-box-select">
                    <select
                        id="tipoSuelo"
                        name="tipo_suelo"
                        value={formData.tipo_suelo}
                        onChange={handleInputChange}
                        required
                        disabled={isLoading}
                    >
                        <option value="">Tipo de suelo</option>
                        <option value="arenoso">Arenoso</option>
                        <option value="arcilloso">Arcilloso</option>
                        <option value="franco">Franco</option>
                    </select>
                    {errors.tipo_suelo && <span className="error">{errors.tipo_suelo}</span>}
                </div>

                <div className="input-box">
                    <input
                        type="number"
                        name="ph_valor"
                        placeholder="pH del suelo (0-14)"
                        value={formData.ph_valor}
                        onChange={handleInputChange}
                        step="0.1"
                        min="0"
                        max="14"
                        required
                        disabled={isLoading}
                    />
                    {errors.ph_valor && <span className="error">{errors.ph_valor}</span>}
                </div>

                <div className="input-box">
                    <input
                        type="number"
                        name="humedad_valor"
                        placeholder="Humedad del suelo (%)"
                        value={formData.humedad_valor}
                        onChange={handleInputChange}
                        step="0.1"
                        min="0"
                        max="100"
                        required
                        disabled={isLoading}
                    />
                    {errors.humedad_valor && <span className="error">{errors.humedad_valor}</span>}
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                >
                    {isLoading ? 'Obteniendo resultados...' : 'Obtener resultados'}
                </button>
            </form>
        </div>
    );
};

export default Form;
import { useState } from "react";

export default function Imc() {

    const [peso, setPeso] = useState("");
    const [altura, setAltura] = useState("");
    const [resultado, setResultado] = useState("");

    function adicionarPeso(e){
        setPeso(e.target.value)
    }

    function adicionarAltura(e){
        setAltura(e.target.value)
    }

    function calcularImc(){
        const imc = peso / (altura * altura);
        setResultado(imc.toFixed(2));
    }

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card shadow p-4" style={{width: "400px"}}>
                
                <h2 className="text-center mb-4">Calculadora de IMC</h2>

                <div className="mb-3">
                    <label className="form-label">Peso (kg)</label>
                    <input 
                        type="number"
                        className="form-control"
                        placeholder="Digite seu peso"
                        value={peso}
                        onChange={adicionarPeso}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Altura (m)</label>
                    <input type="number" step="0.01" className="form-control" placeholder="Digite sua altura" value={altura} onChange={adicionarAltura}
                    />
                </div>

                <button 
                    className="btn btn-outline-info w-100"
                    onClick={calcularImc}
                >
                    Calcular IMC
                </button>

                {resultado && (
                    <div className="alert alert-success mt-3 text-center">
                        Seu IMC é: <strong>{resultado}</strong>
                    </div>
                )}

            </div>
        </div>
    )
}
import React, { useState } from 'react';
import { FaStethoscope, FaPills, FaUserMd, FaChartLine, FaTimes } from 'react-icons/fa';

function DrugInteractionModal({ isOpen, onClose }) {
    const [med1, setMed1] = useState('');
    const [med2, setMed2] = useState('');
    const [result, setResult] = useState(null);

    if (!isOpen) return null;

    const handleCheck = (e) => {
        e.preventDefault();
        if (med1 && med2) {
            // Mock Logic
            const isWarning = (med1.toLowerCase().includes('aspirin') && med2.toLowerCase().includes('warfarin')) ||
                (med1.toLowerCase().includes('ibuprofen') && med2.toLowerCase().includes('lisinopril'));

            setResult({
                type: isWarning ? 'warning' : 'safe',
                message: isWarning ? 'WARNING: High risk of interaction detected. Please consult senior MD.' : 'SAFE: No known clinical interactions found between these medications.'
            });
        }
    };

    return (
        <div className="advisory-modal-backdrop" onClick={onClose}>
            <div className="advisory-modal-card neu-card" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose}>
                    <FaTimes />
                </button>
                <h2 className="modal-title">Drug Interaction Checker</h2>

                <form className="modal-form" onSubmit={handleCheck}>
                    <div className="login-input-group">
                        <label>First Medication</label>
                        <input
                            type="text"
                            className="neu-input"
                            placeholder="e.g. Aspirin"
                            value={med1}
                            onChange={(e) => setMed1(e.target.value)}
                            required
                        />
                    </div>
                    <div className="login-input-group">
                        <label>Second Medication</label>
                        <input
                            type="text"
                            className="neu-input"
                            placeholder="e.g. Warfarin"
                            value={med2}
                            onChange={(e) => setMed2(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="neu-button login-button">
                        Check Interaction
                    </button>
                </form>

                {result && (
                    <div className={`interaction-result ${result.type === 'safe' ? 'interaction-safe' : 'interaction-warning'}`}>
                        {result.message}
                    </div>
                )}
            </div>
        </div>
    );
}

function PhysicianAdvisory() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const cards = [
        {
            id: 'guidelines',
            title: 'Clinical Guidelines',
            description: 'Standard treatment protocols for chronic diseases',
            icon: <FaStethoscope />,
            primary: false
        },
        {
            id: 'drug-checker',
            title: 'Drug Interaction Checker',
            description: 'Check safety between multiple medications',
            icon: <FaPills />,
            primary: true
        },
        {
            id: 'referrals',
            title: 'Specialist Referrals',
            description: 'Connect with senior specialists for expert advice',
            icon: <FaUserMd />,
            primary: false
        },
        {
            id: 'risk-assessment',
            title: 'Patient Risk Assessment',
            description: 'Predict future health risks based on patient history',
            icon: <FaChartLine />,
            primary: false
        }
    ];

    const handleCardClick = (title) => {
        console.log(`Physician Advisory Feature Clicked: ${title}`);
        if (title === 'Drug Interaction Checker') {
            setIsModalOpen(true);
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Physician Advisory Portal</h1>
            </div>

            <div className="advisory-action-bar">
                {cards.map((card) => (
                    <div
                        key={card.id}
                        className={`advisory-action-btn neu-card ${card.primary ? 'primary-btn' : ''}`}
                        onClick={() => handleCardClick(card.title)}
                        title={card.description}
                    >
                        <div className="advisory-btn-icon">
                            {card.icon}
                        </div>
                        <span className="advisory-btn-text">{card.title}</span>
                    </div>
                ))}
            </div>

            <DrugInteractionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}

export default PhysicianAdvisory;

import React from 'react';

const events = [
    { id: 'wedding', label: 'Wedding', icon: '💍' },
    { id: 'interview', label: 'Interview', icon: '💼' },
    { id: 'party', label: 'Party', icon: '🎉' },
    { id: 'casual', label: 'Casual Outing', icon: '☕' },
    { id: 'festival', label: 'Festival', icon: '🏮' },
    { id: 'date', label: 'Date Night', icon: '🍷' },
];

const EventSelector = ({ onNext, onBack, data, setData }) => {
    const handleEventSelect = (eventId) => {
        setData({ ...data, event_type: eventId });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onNext();
    };

    return (
        <div className="glass-card fade-in">
            <h2 className="text-2xl font-bold mb-6 heading-gradient">What's the Occasion?</h2>
            <form onSubmit={handleSubmit}>
                <div className="grid-layout" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                    {events.map((event) => (
                        <div
                            key={event.id}
                            onClick={() => handleEventSelect(event.id)}
                            style={{
                                cursor: 'pointer',
                                border: data.event_type === event.id ? '2px solid var(--accent-primary)' : '1px solid var(--glass-border)',
                                background: data.event_type === event.id ? 'rgba(99, 102, 241, 0.2)' : 'rgba(15, 23, 42, 0.4)',
                                padding: '1.5rem',
                                borderRadius: '0.5rem',
                                textAlign: 'center',
                                transition: 'all 0.2s ease'
                            }}
                        >
                            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{event.icon}</div>
                            <div style={{ fontWeight: '500' }}>{event.label}</div>
                        </div>
                    ))}
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label className="block text-sm mb-2 text-secondary">Style Preference</label>
                    <select
                        name="style_preference"
                        value={data.style_preference}
                        onChange={(e) => setData({ ...data, style_preference: e.target.value })}
                        className="input-field"
                    >
                        <option value="classic">Classic</option>
                        <option value="modern">Modern</option>
                        <option value="streetwear">Streetwear</option>
                        <option value="minimalist">Minimalist</option>
                        <option value="bohemian">Bohemian</option>
                    </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                    <button type="button" onClick={onBack} className="btn-secondary">
                        &larr; Back
                    </button>
                    <button type="submit" className="btn-primary" disabled={!data.event_type}>
                        Get Recommendations ✨
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EventSelector;

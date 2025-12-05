import React from 'react';

const ProfileForm = ({ onNext, data, setData }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setData({ ...data, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onNext();
    };

    return (
        <div className="glass-card fade-in">
            <h2 className="text-2xl font-bold mb-6 heading-gradient">Your Profile</h2>
            <form onSubmit={handleSubmit}>
                <div className="grid-layout" style={{ gap: '1rem' }}>
                    <div>
                        <label className="block text-sm mb-2 text-secondary">Height (cm)</label>
                        <input
                            type="number"
                            name="height"
                            value={data.height}
                            onChange={handleChange}
                            className="input-field"
                            required
                            placeholder="e.g. 170"
                        />
                    </div>
                    <div>
                        <label className="block text-sm mb-2 text-secondary">Weight (kg)</label>
                        <input
                            type="number"
                            name="weight"
                            value={data.weight}
                            onChange={handleChange}
                            className="input-field"
                            required
                            placeholder="e.g. 65"
                        />
                    </div>
                    <div>
                        <label className="block text-sm mb-2 text-secondary">Body Shape</label>
                        <select
                            name="body_shape"
                            value={data.body_shape}
                            onChange={handleChange}
                            className="input-field"
                        >
                            <option value="rectangle">Rectangle</option>
                            <option value="pear">Pear</option>
                            <option value="apple">Apple</option>
                            <option value="hourglass">Hourglass</option>
                            <option value="inverted_triangle">Inverted Triangle</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm mb-2 text-secondary">Skin Tone</label>
                        <select
                            name="skin_tone"
                            value={data.skin_tone}
                            onChange={handleChange}
                            className="input-field"
                        >
                            <option value="neutral">Neutral</option>
                            <option value="warm">Warm</option>
                            <option value="cool">Cool</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm mb-2 text-secondary">Gender</label>
                        <select
                            name="gender"
                            value={data.gender}
                            onChange={handleChange}
                            className="input-field"
                        >
                            <option value="female">Female</option>
                            <option value="male">Male</option>
                            <option value="non-binary">Non-binary</option>
                        </select>
                    </div>
                </div>
                <div style={{ marginTop: '2rem', textAlign: 'right' }}>
                    <button type="submit" className="btn-primary">
                        Next: Event Details &rarr;
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProfileForm;

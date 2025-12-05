import React, { useState, useEffect } from 'react';

const RecommendationResult = ({ result, onReset, userProfile }) => {
    const [avatarUrl, setAvatarUrl] = useState('');
    const [customColors, setCustomColors] = useState({
        top: '',
        bottom: '',
        footwear: ''
    });
    const [localProfile, setLocalProfile] = useState(userProfile);
    const [isGenerating, setIsGenerating] = useState(false);

    useEffect(() => {
        if (userProfile) setLocalProfile(userProfile);
    }, [userProfile]);

    // Generate Image Function
    const generateImage = () => {
        if (result && localProfile) {
            setIsGenerating(true);

            // Build prompt with custom colors if present
            let topDesc = result.top_wear;
            if (customColors.top) topDesc += ` (color: ${customColors.top})`;

            let bottomDesc = result.bottom_wear;
            if (customColors.bottom) bottomDesc += ` (color: ${customColors.bottom})`;

            let footwearDesc = result.footwear;
            if (customColors.footwear) footwearDesc += ` (color: ${customColors.footwear})`;

            const prompt = `full body fashion sketch of a ${localProfile.gender} model with ${localProfile.body_shape} body shape and ${localProfile.skin_tone} skin tone wearing ${topDesc} and ${bottomDesc} with ${footwearDesc}, ${localProfile.event_type} setting, ${localProfile.style_preference} style, white background, high quality, 4k`;

            const encodedPrompt = encodeURIComponent(prompt);
            // Add random seed to force refresh
            const newUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=400&height=600&nologo=true&seed=${Math.floor(Math.random() * 10000)}`;

            // Preload image to avoid flickering
            const img = new Image();
            img.onload = () => {
                setAvatarUrl(newUrl);
                setIsGenerating(false);
            };
            img.src = newUrl;
        }
    };

    // Initial Generation
    useEffect(() => {
        generateImage();
    }, [result]); // Run once when result loads

    const handleDownload = async () => {
        if (!avatarUrl) return;
        try {
            const response = await fetch(avatarUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `vianera-outfit-${Date.now()}.jpg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Download failed:", error);
            alert("Could not download image directly. Opening in new tab instead.");
            window.open(avatarUrl, '_blank');
        }
    };

    const handleProfileChange = (e) => {
        setLocalProfile({ ...localProfile, [e.target.name]: e.target.value });
    };

    if (!result) return null;

    return (
        <div className="glass-card fade-in">
            <h2 className="text-3xl font-bold mb-2 heading-gradient">Your Created Look</h2>
            <p className="text-secondary mb-8">{result.reasoning}</p>

            <div className="grid-layout" style={{ gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>

                {/* Left Column: Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="glass-card" style={{ background: 'rgba(255,255,255,0.03)' }}>
                        <h3 className="text-xl font-semibold mb-4 text-accent-primary">The Outfit</h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li className="mb-3"><strong>Top:</strong> {result.top_wear}</li>
                            <li className="mb-3"><strong>Bottom:</strong> {result.bottom_wear}</li>
                            <li className="mb-3"><strong>Footwear:</strong> {result.footwear}</li>
                        </ul>
                    </div>

                    <div className="glass-card" style={{ background: 'rgba(255,255,255,0.03)' }}>
                        <h3 className="text-xl font-semibold mb-4 text-accent-primary">Accessories & Palette</h3>
                        <div className="mb-4">
                            <strong>Accessories:</strong>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                                {result.accessories.map((acc, i) => (
                                    <span key={i} style={{ background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.9rem' }}>{acc}</span>
                                ))}
                            </div>
                        </div>
                        <div>
                            <strong>Color Palette:</strong>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                                {result.color_palette.map((item, i) => (
                                    <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                        <div
                                            style={{
                                                width: '40px',
                                                height: '40px',
                                                borderRadius: '50%',
                                                background: item.hex,
                                                border: '2px solid rgba(255,255,255,0.2)',
                                                boxShadow: '0 0 10px rgba(0,0,0,0.3)'
                                            }}
                                            title={item.color}
                                        ></div>
                                        <span style={{ fontSize: '0.7rem', marginTop: '0.4rem', maxWidth: '60px', textAlign: 'center' }}>{item.color}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Edit Profile Section */}
                    <div className="glass-card" style={{ background: 'rgba(255,255,255,0.03)' }}>
                        <h3 className="text-xl font-semibold mb-4 text-accent-primary">Edit Profile & Visualize</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div>
                                <label className="block text-xs mb-1 text-secondary">Body Shape</label>
                                <select name="body_shape" value={localProfile.body_shape} onChange={handleProfileChange} className="input-field" style={{ padding: '0.5rem', fontSize: '0.9rem' }}>
                                    <option value="rectangle">Rectangle</option>
                                    <option value="pear">Pear</option>
                                    <option value="apple">Apple</option>
                                    <option value="hourglass">Hourglass</option>
                                    <option value="inverted_triangle">Inverted Triangle</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs mb-1 text-secondary">Skin Tone</label>
                                <select name="skin_tone" value={localProfile.skin_tone} onChange={handleProfileChange} className="input-field" style={{ padding: '0.5rem', fontSize: '0.9rem' }}>
                                    <option value="neutral">Neutral</option>
                                    <option value="warm">Warm</option>
                                    <option value="cool">Cool</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs mb-1 text-secondary">Event</label>
                                <select name="event_type" value={localProfile.event_type} onChange={handleProfileChange} className="input-field" style={{ padding: '0.5rem', fontSize: '0.9rem' }}>
                                    <option value="casual">Casual</option>
                                    <option value="wedding">Wedding</option>
                                    <option value="party">Party</option>
                                    <option value="interview">Interview</option>
                                    <option value="festival">Festival</option>
                                    <option value="date">Date Night</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs mb-1 text-secondary">Style</label>
                                <select name="style_preference" value={localProfile.style_preference} onChange={handleProfileChange} className="input-field" style={{ padding: '0.5rem', fontSize: '0.9rem' }}>
                                    <option value="classic">Classic</option>
                                    <option value="modern">Modern</option>
                                    <option value="streetwear">Streetwear</option>
                                    <option value="minimalist">Minimalist</option>
                                    <option value="bohemian">Bohemian</option>
                                </select>
                            </div>
                        </div>
                        <button
                            onClick={generateImage}
                            className="btn-primary"
                            style={{ marginTop: '1rem', width: '100%' }}
                            disabled={isGenerating}
                        >
                            {isGenerating ? 'Regenerating...' : 'Update Visualization 🔄'}
                        </button>
                    </div>
                </div>

                {/* Right Column: Avatar & Customization */}
                <div className="glass-card" style={{ background: 'rgba(255,255,255,0.03)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h3 className="text-xl font-semibold text-accent-primary">AI Visualization</h3>

                    {/* Image Display */}
                    <div style={{ position: 'relative', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.2)', borderRadius: '0.5rem' }}>
                        {isGenerating && (
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.5)', borderRadius: '0.5rem', zIndex: 10 }}>
                                <span>Generating...</span>
                            </div>
                        )}
                        {avatarUrl ? (
                            <img
                                src={avatarUrl}
                                alt="AI Generated Outfit"
                                style={{ maxWidth: '100%', maxHeight: '400px', borderRadius: '0.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
                            />
                        ) : (
                            <div>Loading...</div>
                        )}
                    </div>

                    {/* Download Button */}
                    <button onClick={handleDownload} className="btn-secondary" style={{ width: '100%' }}>
                        Download Image ⬇️
                    </button>

                    {/* Customization Controls */}
                    <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                        <h4 className="text-lg font-semibold mb-3">Customize Colors</h4>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <div>
                                <label className="block text-xs mb-1 text-secondary">Top / Shirt Color</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Red, Navy, Pastel Pink"
                                    className="input-field"
                                    style={{ padding: '0.5rem', fontSize: '0.9rem', marginBottom: 0 }}
                                    value={customColors.top}
                                    onChange={(e) => setCustomColors({ ...customColors, top: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs mb-1 text-secondary">Bottom / Pants Color</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Black, Beige, Denim"
                                    className="input-field"
                                    style={{ padding: '0.5rem', fontSize: '0.9rem', marginBottom: 0 }}
                                    value={customColors.bottom}
                                    onChange={(e) => setCustomColors({ ...customColors, bottom: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs mb-1 text-secondary">Footwear Color</label>
                                <input
                                    type="text"
                                    placeholder="e.g. White, Brown Leather"
                                    className="input-field"
                                    style={{ padding: '0.5rem', fontSize: '0.9rem', marginBottom: 0 }}
                                    value={customColors.footwear}
                                    onChange={(e) => setCustomColors({ ...customColors, footwear: e.target.value })}
                                />
                            </div>
                            <button
                                onClick={generateImage}
                                className="btn-primary"
                                style={{ marginTop: '0.5rem' }}
                                disabled={isGenerating}
                            >
                                {isGenerating ? 'Updating...' : 'Update Visualization 🎨'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid-layout" style={{ marginTop: '2rem' }}>
                <div>
                    <h4 className="text-lg font-semibold mb-2 text-green-400">Do's</h4>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        {result.dos.map((item, i) => <li key={i} className="mb-1">{item}</li>)}
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-semibold mb-2 text-red-400">Don'ts</h4>
                    <ul style={{ paddingLeft: '1.5rem' }}>
                        {result.donts.map((item, i) => <li key={i} className="mb-1">{item}</li>)}
                    </ul>
                </div>
            </div>

            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
                <button onClick={onReset} className="btn-secondary">
                    Start Over
                </button>
            </div>
        </div>
    );
};

export default RecommendationResult;

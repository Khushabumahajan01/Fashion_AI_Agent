import React, { useState } from 'react';
import ProfileForm from './components/ProfileForm';
import EventSelector from './components/EventSelector';
import RecommendationResult from './components/RecommendationResult';

function App() {
  const [step, setStep] = useState(0);
  const [profileData, setProfileData] = useState({
    height: '',
    weight: '',
    body_shape: 'rectangle',
    skin_tone: 'neutral',
    gender: 'female',
    event_type: '',
    style_preference: 'classic',
  });
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGetRecommendation = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/recommend-outfit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
      });
      const data = await response.json();
      setRecommendation(data);
      setStep(2);
    } catch (error) {
      console.error("Error fetching recommendation:", error);
      alert("Failed to get recommendation. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <header style={{ textAlign: 'center', marginBottom: '3rem', paddingTop: '2rem' }}>
        <h1 className="heading-gradient" style={{ fontSize: '3rem', margin: 0 }}>Fashion AI Agent </h1>
        <p className="text-secondary" style={{ fontSize: '1.2rem' }}>Your Personal AI Fashion Consultant</p>
      </header>

      <main>
        {!loading && step === 0 && (
          <ProfileForm
            data={profileData}
            setData={setProfileData}
            onNext={() => setStep(1)}
          />
        )}
        {!loading && step === 1 && (
          <EventSelector
            data={profileData}
            setData={setProfileData}
            onNext={handleGetRecommendation}
            onBack={() => setStep(0)}
          />
        )}
        {!loading && step === 2 && (
          <RecommendationResult
            result={recommendation}
            userProfile={profileData}
            onReset={() => {
              window.location.reload();
            }}
          />
        )}
        {loading && (
          <div className="glass-card fade-in" style={{ textAlign: 'center', padding: '4rem' }}>
            <div className="text-2xl font-bold heading-gradient">Analyzing your profile...</div>
            <p className="text-secondary mt-2">Our AI is curating the perfect look for you.</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

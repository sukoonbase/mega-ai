
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VoiceStudio from './components/VoiceStudio';
import VideoStudio from './components/VideoStudio';
import AILab from './components/AILab';
import Pricing from './components/Pricing';
import Billing from './components/Billing';
import Store from './components/Store';
import HelpCenter from './components/HelpCenter';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';
import { PlanType, TabType } from './types';
import { PLANS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('create');
  const [currentPlan, setCurrentPlan] = useState<PlanType>('None');
  const [coins, setCoins] = useState<number>(0);

  useEffect(() => {
    const savedPlan = localStorage.getItem('mega_ai_plan') as PlanType;
    if (savedPlan) setCurrentPlan(savedPlan);
    
    const savedCoins = localStorage.getItem('mega_ai_coins');
    if (savedCoins) setCoins(parseInt(savedCoins));
  }, []);

  const handlePlanUpdate = (plan: PlanType) => {
    const planDetails = PLANS.find(p => p.id === plan);
    if (planDetails) {
      const newCoins = coins + planDetails.coinsGranted;
      setCoins(newCoins);
      localStorage.setItem('mega_ai_coins', newCoins.toString());
    }
    setCurrentPlan(plan);
    localStorage.setItem('mega_ai_plan', plan);
  };

  const addCoins = (amount: number) => {
    const newCoins = coins + amount;
    setCoins(newCoins);
    localStorage.setItem('mega_ai_coins', newCoins.toString());
  };

  const deductCoins = (amount: number) => {
    const newCoins = Math.max(0, coins - amount);
    setCoins(newCoins);
    localStorage.setItem('mega_ai_coins', newCoins.toString());
  };

  const handleAdminLogin = (pin: string) => {
    if (pin === '3312558875') {
      handlePlanUpdate('Ultra');
      setActiveTab('admin');
      alert("System Administrator Session Started.");
    } else {
      alert("Invalid Security PIN.");
    }
  };

  const handleBack = () => setActiveTab('create');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-blue-500/30">
      <Navbar onTabChange={setActiveTab} activeTab={activeTab} currentPlan={currentPlan} coins={coins} />
      
      <main className="flex-grow pt-24 pb-12">
        {activeTab === 'create' ? (
          <>
            {currentPlan === 'None' && <Hero onGetStarted={() => setActiveTab('pricing')} />}
            <div className="container mx-auto px-4 py-8 md:py-16">
              <VoiceStudio currentPlan={currentPlan} coins={coins} onDeductCoins={deductCoins} />
            </div>
          </>
        ) : activeTab === 'video' ? (
          <div className="container mx-auto px-4 py-8 md:py-16">
            <VideoStudio currentPlan={currentPlan} coins={coins} onDeductCoins={deductCoins} onBack={handleBack} />
          </div>
        ) : activeTab === 'lab' ? (
          <div className="container mx-auto px-4 py-8 md:py-16">
            <AILab currentPlan={currentPlan} coins={coins} onDeductCoins={deductCoins} onBack={handleBack} />
          </div>
        ) : activeTab === 'pricing' ? (
          <div className="container mx-auto px-4 py-8 md:py-16">
             <Pricing currentPlan={currentPlan} onBack={handleBack} onSelectPlan={(p) => {
                if (p === 'Free') handlePlanUpdate('Free');
                else setActiveTab('billing');
              }} />
          </div>
        ) : activeTab === 'help' ? (
          <div className="container mx-auto px-4 py-8 md:py-16">
            <HelpCenter onBack={handleBack} />
          </div>
        ) : activeTab === 'store' ? (
          <div className="container mx-auto px-4 py-8 md:py-16">
            <Store onPurchase={addCoins} onBack={handleBack} />
          </div>
        ) : activeTab === 'admin' ? (
          <div className="container mx-auto px-4 py-8 md:py-16">
            <AdminDashboard currentPlan={currentPlan} onBack={handleBack} />
          </div>
        ) : (
          <div className="container mx-auto px-4 py-8 md:py-16">
            <Billing onPaymentSuccess={handlePlanUpdate} onBack={handleBack} />
          </div>
        )}
      </main>

      <Footer onAdminLogin={handleAdminLogin} />
    </div>
  );
};

export default App;

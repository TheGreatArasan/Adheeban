import React from 'react';
import { Award, Crown, Shield, Star, Gift, ChevronRight } from 'lucide-react';
import { LOYALTY_TIERS, BUSINESS_INFO } from '../constants';

const LoyaltyProgram: React.FC = () => {
  // Mock user progress
  const currentPoints = 1250;
  const currentTier = LOYALTY_TIERS.find(t => 
    currentPoints >= t.minPoints && (t.maxPoints ? currentPoints <= t.maxPoints : true)
  ) || LOYALTY_TIERS[0];
  
  const nextTierIndex = LOYALTY_TIERS.indexOf(currentTier) + 1;
  const nextTier = nextTierIndex < LOYALTY_TIERS.length ? LOYALTY_TIERS[nextTierIndex] : null;

  const progress = nextTier 
    ? ((currentPoints - currentTier.minPoints) / (nextTier.minPoints - currentTier.minPoints)) * 100
    : 100;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield': return <Shield size={24} />;
      case 'Award': return <Award size={24} />;
      case 'Crown': return <Crown size={24} />;
      default: return <Star size={24} />;
    }
  };

  const handleRedeem = () => {
    const phone = BUSINESS_INFO.contact.phone.replace(/[^0-9]/g, '');
    const message = `Hi AIT, I would like to redeem my loyalty points (Current Balance: ${currentPoints}).`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="loyalty" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-ait-blue/10 text-ait-blue rounded-full text-xs font-bold mb-4">
            AIT REWARDS
          </span>
          <h2 className="text-3xl font-bold text-ait-dark">Loyalty Has Its Perks</h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Join the AIT Inner Circle. Earn points on every repair and purchase. Redeem for exclusive discounts and priority service.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* User Card Mockup */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 relative">
              <div className="bg-ait-dark p-6 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Crown size={100} />
                </div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-slate-400 text-sm">Current Balance</p>
                    <h3 className="text-3xl font-bold">{currentPoints} <span className="text-sm font-normal">pts</span></h3>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold bg-white/20 uppercase tracking-wider`}>
                    {currentTier.name} Member
                  </div>
                </div>
                
                {nextTier ? (
                   <div className="mt-4">
                     <div className="flex justify-between text-xs text-slate-300 mb-1">
                       <span>Progress to {nextTier.name}</span>
                       <span>{nextTier.minPoints - currentPoints} pts needed</span>
                     </div>
                     <div className="w-full bg-white/10 rounded-full h-2">
                       <div className="bg-ait-accent h-2 rounded-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                     </div>
                   </div>
                ) : (
                  <div className="mt-4 text-ait-accent text-sm font-bold flex items-center gap-2">
                    <Star size={16} fill="currentColor" /> Top Tier Status Achieved
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <Gift size={18} className="text-ait-blue" /> Your Active Benefits
                </h4>
                <ul className="space-y-3">
                  {currentTier.benefits.map((benefit, idx) => (
                    <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={handleRedeem}
                  className="w-full mt-6 py-2.5 border-2 border-dashed border-ait-blue text-ait-blue rounded-lg font-bold hover:bg-ait-blue hover:text-white transition-colors"
                >
                  Redeem Points
                </button>
              </div>
            </div>
          </div>

          {/* Tiers Explanation */}
          <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {LOYALTY_TIERS.map((tier) => (
              <div key={tier.name} className={`p-6 rounded-xl border transition-all hover:shadow-lg ${
                tier.name === currentTier.name ? 'border-ait-blue ring-1 ring-ait-blue bg-white' : 'border-slate-200 bg-white/50'
              }`}>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${tier.color}`}>
                  {getIcon(tier.iconName)}
                </div>
                <h3 className="text-lg font-bold text-ait-dark mb-1">{tier.name}</h3>
                <p className="text-xs text-slate-500 mb-4 font-mono">
                  {tier.minPoints}{tier.maxPoints ? ` - ${tier.maxPoints}` : '+'} pts
                </p>
                <ul className="space-y-2">
                  {tier.benefits.map((benefit, idx) => (
                    <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                      <span className="text-ait-blue mt-0.5">•</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoyaltyProgram;
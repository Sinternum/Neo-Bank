import React, { useState, useRef } from 'react';
import { Icon } from './Icons';
import { formatRON, formatDate } from '../utils';

export const Dashboard = ({ username, balance, transactions, onAction, onOpenGhost, onTxClick }) => {
    const clickTimerRef = useRef(null);
    const clickCountRef = useRef(0);

    const handleHeaderClick = () => {
        clickCountRef.current += 1;
        clearTimeout(clickTimerRef.current);
        clickTimerRef.current = setTimeout(() => { clickCountRef.current = 0; }, 800);
        if (clickCountRef.current === 3) {
            clearTimeout(clickTimerRef.current);
            clickCountRef.current = 0;
            onOpenGhost();
        }
    };

    return (
        <div className="space-y-6 pb-24 page-enter">
            <div className="flex justify-between items-center px-2">
                <div className="flex items-center gap-3 cursor-pointer select-none active:scale-95 transition" onClick={handleHeaderClick}>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 border border-gray-600 flex items-center justify-center font-bold text-xs text-gray-300 shadow-lg">
                        {username.charAt(0)}
                    </div>
                    <div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-wide">Bonjour</p>
                        <p className="text-sm font-medium text-white">{username}</p>
                    </div>
                </div>
                <button onClick={() => onAction('scan')} className="p-2.5 rounded-full glass-panel active:scale-95 transition hover:bg-white/5">
                    <Icon name="scan" className="text-white" />
                </button>
            </div>

            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-neon via-purple-500 to-neonPurple rounded-2xl blur opacity-30"></div>
                <div className="relative glass-panel rounded-2xl p-6 flex flex-col gap-6">
                    <div>
                        <p className="text-gray-400 text-xs font-medium mb-1">Solde disponible</p>
                        <h1 className="text-4xl font-bold text-white tracking-tight font-sans">{formatRON(balance)}</h1>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={() => onAction('transfer')} className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center gap-2 transition active:scale-95">
                            <Icon name="send" size={16} /><span className="text-xs font-semibold">Virement</span>
                        </button>
                        <button onClick={() => onAction('exchange')} className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center gap-2 transition active:scale-95">
                            <Icon name="repeat" size={16} /><span className="text-xs font-semibold">Change</span>
                        </button>
                    </div>
                </div>
            </div>

            <div>
                <div className="flex justify-between items-end mb-4 px-2">
                    <h3 className="text-base font-semibold text-white">Aujourd'hui</h3>
                    <button className="text-[10px] text-neon font-medium bg-neon/10 px-2 py-1 rounded">TOUT VOIR</button>
                </div>
                <div className="space-y-3">
                    {transactions.map(tx => (
                        <button key={tx.id} onClick={() => onTxClick(tx)} className="w-full glass-panel p-4 rounded-xl flex items-center justify-between active:bg-white/10 transition border-0 border-b border-white/5 text-left">
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.amount < 0 ? 'bg-white/5' : 'bg-green-500/10'}`}>
                                    {tx.merchant.includes("Ctp") ? <Icon name="bus" size={18} className="text-purple-400"/> : 
                                    <Icon name="arrowUpRight" size={18} className={tx.amount < 0 ? "text-white rotate-45" : "text-green-400 rotate-[225deg]"} />}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-white">{tx.merchant}</p>
                                    <p className="text-[10px] text-gray-500 mt-0.5">{formatDate(tx.date).time} • {tx.category}</p>
                                </div>
                            </div>
                            <span className={`text-sm font-mono font-medium ${tx.amount > 0 ? 'text-green-400' : 'text-white'}`}>
                                {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const CardsPage = ({ username }) => {
    const [isFrozen, setIsFrozen] = useState(false);
    const [showDetails, setShowDetails] = useState(false);

    return (
        <div className="page-enter pt-4 px-2 space-y-8 pb-24">
            <div className="flex justify-between items-center mb-4"><h2 className="text-2xl font-bold">Cartes</h2><button className="p-2 bg-white/5 rounded-full text-neon active:scale-95 transition"><Icon name="plus" size={16} /></button></div>
            <div className={`relative w-full h-56 rounded-2xl p-6 flex flex-col justify-between transition-all duration-500 overflow-hidden ${isFrozen ? 'bg-gray-800 grayscale border border-gray-600' : 'bg-gradient-to-br from-neon/30 via-purple-500/40 to-neonPurple/60 border border-white/20 shadow-[0_0_30px_rgba(188,19,254,0.3)]'}`}>
                {isFrozen && (<div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-10"><div className="bg-black/80 px-4 py-2 rounded-full flex items-center gap-2 text-white font-medium shadow-lg"><Icon name="lock" size={16} /> Carte Gelée</div></div>)}
                <div className="flex justify-between items-start relative z-0"><Icon name="creditCard" size={28} className="text-white opacity-80" /><span className="text-lg font-bold italic tracking-wider text-white opacity-90 drop-shadow-md">NeoBank</span></div>
                <div className="relative z-0 mt-4"><p className="text-[10px] text-gray-300 uppercase tracking-widest mb-1">Numéro de carte</p><p className="text-2xl font-mono tracking-widest text-white drop-shadow-md">{showDetails ? "4829 1032 4920 4829" : "•••• •••• •••• 4829"}</p></div>
                <div className="flex justify-between items-end relative z-0 mt-2">
                    <div><p className="text-[10px] text-gray-300 uppercase tracking-widest mb-0.5">Titulaire</p><p className="text-sm font-medium text-white uppercase tracking-wider">{username}</p></div>
                    <div className="text-right"><p className="text-[10px] text-gray-300 uppercase tracking-widest mb-0.5">Expire</p><p className="text-sm font-medium text-white font-mono">{showDetails ? "12/28" : "••/••"}</p></div>
                    {showDetails && (<div className="text-right animate-fade-in"><p className="text-[10px] text-gray-300 uppercase tracking-widest mb-0.5">CVV</p><p className="text-sm font-medium text-white font-mono">492</p></div>)}
                </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
                <button onClick={() => setShowDetails(!showDetails)} className="flex flex-col items-center gap-2 active:scale-95 transition">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${showDetails ? 'bg-neon text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]' : 'bg-white/10 text-white hover:bg-white/20'}`}><Icon name="eye" size={22} /></div><span className="text-[10px] text-gray-400 font-medium">Détails</span>
                </button>
                <button onClick={() => setIsFrozen(!isFrozen)} className="flex flex-col items-center gap-2 active:scale-95 transition">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${isFrozen ? 'bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]' : 'bg-white/10 text-white hover:bg-white/20'}`}><Icon name={isFrozen ? 'lock' : 'unlock'} size={22} /></div><span className="text-[10px] text-gray-400 font-medium">{isFrozen ? 'Dégeler' : 'Geler'}</span>
                </button>
                <button className="flex flex-col items-center gap-2 active:scale-95 transition"><div className="w-14 h-14 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"><Icon name="sliders" size={22} /></div><span className="text-[10px] text-gray-400 font-medium">Limites</span></button>
                <button className="flex flex-col items-center gap-2 active:scale-95 transition"><div className="w-14 h-14 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20"><Icon name="shield" size={22} /></div><span className="text-[10px] text-gray-400 font-medium">Code PIN</span></button>
            </div>
            <div className="space-y-3">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Sécurité & Paiements</h3>
                {['Paiements en ligne', 'Paiements sans contact', 'Retraits DAB'].map(opt => (
                    <div key={opt} className="p-4 glass-panel rounded-xl text-sm flex justify-between items-center active:bg-white/10 transition cursor-pointer">
                        <div className="flex items-center gap-3"><span className="text-white">{opt}</span></div>
                        <div className="w-10 h-6 bg-neon rounded-full relative transition-colors"><div className="w-5 h-5 bg-black rounded-full absolute right-0.5 top-0.5 shadow"></div></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- NOUVELLE PAGE : STATISTIQUES ---
export const StatsPage = ({ transactions }) => {
    // Calculs automatiques basés sur l'historique
    const expenses = transactions.filter(t => t.amount < 0);
    const income = transactions.filter(t => t.amount > 0);

    const totalSpent = expenses.reduce((acc, t) => acc + Math.abs(t.amount), 0);
    const totalEarned = income.reduce((acc, t) => acc + t.amount, 0);

    // Groupement par catégorie
    const categoryTotals = expenses.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
        return acc;
    }, {});

    // Tri pour afficher les plus grosses dépenses en premier
    const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);

    const colors = ['bg-neon', 'bg-purple-500', 'bg-pink-500', 'bg-yellow-400', 'bg-blue-400'];

    return (
        <div className="page-enter pt-4 px-2 space-y-8 pb-24">
            <h2 className="text-2xl font-bold mb-4">Statistiques</h2>

            <div className="grid grid-cols-2 gap-4">
                <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Dépenses</p>
                    <p className="text-xl font-bold text-white font-mono">{formatRON(totalSpent)}</p>
                </div>
                <div className="glass-panel p-5 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Revenus</p>
                    <p className="text-xl font-bold text-green-400 font-mono">{formatRON(totalEarned)}</p>
                </div>
            </div>

            <div>
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Répartition des dépenses</h3>
                <div className="space-y-6 glass-panel p-6 rounded-2xl">
                    {sortedCategories.length === 0 ? (
                        <p className="text-xs text-gray-500 text-center">Aucune dépense pour le moment.</p>
                    ) : (
                        sortedCategories.map(([category, amount], index) => {
                            const percentage = ((amount / totalSpent) * 100).toFixed(0);
                            const barColor = colors[index % colors.length];

                            return (
                                <div key={category} className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <span className="text-sm font-medium text-white">{category}</span>
                                        <div className="text-right">
                                            <span className="text-xs font-mono text-white mr-2">{formatRON(amount)}</span>
                                            <span className="text-[10px] text-gray-500 font-mono">{percentage}%</span>
                                        </div>
                                    </div>
                                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <div className={`h-full ${barColor} rounded-full transition-all duration-1000 ease-out`} style={{ width: `${percentage}%` }}></div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};

const SettingsModal = ({ username, balance, onClose, onSave }) => {
    const [name, setName] = useState(username);
    const [bal, setBal] = useState(balance);
    return (
         <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
            <div className="glass-panel w-full max-w-sm p-6 rounded-2xl relative z-10">
                <h3 className="text-lg font-bold mb-4">Configuration</h3>
                <div className="space-y-4 mb-6">
                    <div><label className="text-xs text-gray-500 uppercase">Nom d'utilisateur</label><input value={name} onChange={e => setName(e.target.value)} className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none focus:border-neon"/></div>
                    <div><label className="text-xs text-gray-500 uppercase">Solde Initial (RON)</label><input type="number" value={bal} onChange={e => setBal(e.target.value)} className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white outline-none focus:border-neon"/></div>
                </div>
                <div className="flex gap-2">
                    <button onClick={onClose} className="flex-1 py-2 bg-white/5 rounded-lg text-sm">Annuler</button>
                    <button onClick={() => { onSave(name, parseFloat(bal)); onClose(); }} className="flex-1 py-2 bg-neon text-black rounded-lg text-sm font-bold">Enregistrer</button>
                </div>
            </div>
         </div>
    );
};

export const ProfilePage = ({ username, balance, onSaveSettings }) => {
    const [isEditing, setIsEditing] = useState(false);
    return (
        <div className="page-enter pt-10 px-6">
            <h2 className="text-2xl font-bold mb-6">Profil</h2>
            <div className="glass-panel p-4 rounded-2xl flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center font-bold text-lg">{username.charAt(0)}</div>
                    <div><p className="text-sm font-medium">{username}</p><p className="text-xs text-gray-500">Edition Standard</p></div>
                </div>
                <button onClick={() => setIsEditing(true)} className="p-2 bg-white/5 rounded-full active:scale-95"><Icon name="settings" size={16} /></button>
            </div>
            {isEditing && <SettingsModal username={username} balance={balance} onClose={() => setIsEditing(false)} onSave={onSaveSettings} />}
            <div className="space-y-2">
                 {['Sécurité', 'Limites', 'Aide'].map(i => (
                    <div key={i} className="p-4 glass-panel rounded-xl text-sm flex justify-between active:bg-white/10 transition cursor-pointer">
                        {i} <Icon name="chevronLeft" className="rotate-180 text-gray-600" size={16}/>
                    </div>
                 ))}
            </div>
        </div>
    );
};
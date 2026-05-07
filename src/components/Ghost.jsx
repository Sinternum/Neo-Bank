import React, { useState } from 'react';
import { Icon } from './Icons';
import { generateId } from '../utils';

export const GhostPanel = ({ isOpen, onClose, balance, setBalance, transactions, setTransactions, addTransaction, username, setUsername }) => {
    if (!isOpen) return null;
    const [customMerch, setCustomMerch] = useState('');
    const [customAmt, setCustomAmt] = useState('');
    const [tempUsername, setTempUsername] = useState('');
    const [tempBalance, setTempBalance] = useState('');

    const handleCtpClick = (amount) => addTransaction({ id: generateId(), merchant: 'Ctp Cluj-Napoca', category: 'Transport', amount: -amount, date: new Date().toISOString() });
    const handleClearCtp = () => setTransactions(prev => prev.filter(tx => !tx.merchant.includes("Ctp")));
    const handleManualInject = () => {
        if(customMerch && customAmt) {
            addTransaction({ id: generateId(), merchant: customMerch, category: 'Divers', amount: parseFloat(customAmt), date: new Date().toISOString() });
            setCustomMerch(''); setCustomAmt('');
        }
    };

    return (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex flex-col justify-end pb-10 px-4 animate-fade-in">
            <div className="glass-panel p-6 rounded-2xl border-t border-neon/50 max-h-[85vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6"><h2 className="text-neon font-mono text-xs uppercase tracking-[0.2em]">Système de Contrôle</h2><button onClick={onClose}><Icon name="x" className="text-gray-400" /></button></div>
                
                <div className="mb-6">
                    <label className="text-gray-500 text-[10px] uppercase mb-2 block">Paiements Rapides (CTP)</label>
                    <div className="grid grid-cols-2 gap-3">
                        {[3.50, 5.00].map((amt, i) => (
                            <button key={i} onClick={() => handleCtpClick(amt)} className="ctp-btn py-3 rounded-xl flex flex-col items-center justify-center active:scale-95 transition">
                                <span className="text-xs font-bold text-white">Billet CTP</span><span className="text-[10px] text-neonPurple">-{amt.toFixed(2)} RON</span>
                            </button>
                        ))}
                        <button onClick={handleClearCtp} className="col-span-2 mt-1 py-2 rounded-xl bg-red-900/30 text-red-400 border border-red-900/50 text-[10px] font-bold uppercase transition active:scale-95">Supprimer Historique CTP</button>
                    </div>
                </div>

                <div className="mb-6">
                    <label className="text-gray-500 text-[10px] uppercase mb-2 block">Modifier Nom Utilisateur</label>
                    <div className="flex gap-2">
                        <input placeholder={username} value={tempUsername} onChange={e => setTempUsername(e.target.value)} className="bg-gray-900/50 border border-gray-700 rounded-lg px-3 py-2 text-white w-full font-mono text-sm focus:border-neon outline-none" />
                        <button onClick={() => { if(tempUsername) setUsername(tempUsername); }} className="bg-neon/20 text-neon border border-neon/50 px-4 rounded-lg text-xs font-bold uppercase">Set</button>
                    </div>
                </div>

                <div className="mb-6">
                    <label className="text-gray-500 text-[10px] uppercase mb-2 block">Modifier Solde Principal</label>
                    <div className="flex gap-2">
                        <input type="number" placeholder={balance} value={tempBalance} onChange={e => setTempBalance(e.target.value)} className="bg-gray-900/50 border border-gray-700 rounded-lg px-3 py-2 text-white w-full font-mono text-sm focus:border-neon outline-none" />
                        <button onClick={() => { if(tempBalance) setBalance(parseFloat(tempBalance)); }} className="bg-neon/20 text-neon border border-neon/50 px-4 rounded-lg text-xs font-bold uppercase">Set</button>
                    </div>
                </div>

                <div>
                    <label className="text-gray-500 text-[10px] uppercase mb-2 block">Transaction Manuelle</label>
                    <div className="flex gap-2 mb-2">
                        <input placeholder="Marchand" value={customMerch} onChange={e => setCustomMerch(e.target.value)} className="bg-gray-900/50 border border-gray-700 rounded-lg px-3 py-2 text-white w-2/3 text-xs outline-none"/>
                        <input placeholder="-10.50" type="number" value={customAmt} onChange={e => setCustomAmt(e.target.value)} className="bg-gray-900/50 border border-gray-700 rounded-lg px-3 py-2 text-white w-1/3 text-xs outline-none"/>
                    </div>
                    <button onClick={handleManualInject} className="w-full py-3 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs text-gray-300 font-medium transition active:scale-95">Ajouter la transaction</button>
                </div>
            </div>
        </div>
    );
};
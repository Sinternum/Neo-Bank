import React, { useState } from 'react';
import { Icon } from './Icons';
import { formatRON, formatDate } from '../utils';

export const LoadingScreen = () => (
    <div className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center">
        <div className="w-24 h-24 relative logo-container animate-logo-spin">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_20px_rgba(0,240,255,0.6)]">
                <defs><linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#00f0ff" /><stop offset="100%" stopColor="#bc13fe" /></linearGradient></defs>
                <path d="M25 20 L25 80 L75 20 L75 80" stroke="url(#grad1)" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
        <p className="absolute bottom-10 text-[10px] text-gray-500 font-mono tracking-widest">SECURE CONNECTION...</p>
    </div>
);

export const PinScreen = ({ onUnlock }) => {
    const [pin, setPin] = useState("");
    const handlePress = (num) => {
        if (pin.length < 4) {
            const newPin = pin + num;
            setPin(newPin);
            if (newPin.length === 4) setTimeout(() => onUnlock(), 300);
        }
    };
    return (
        <div className="fixed inset-0 z-[150] bg-[#050507] flex flex-col items-center justify-between py-12 px-6 animate-fade-in">
            <div className="flex flex-col items-center mt-10">
                <h2 className="text-white font-medium text-lg mb-8">Entrez votre code</h2>
                <div className="flex gap-4 mb-8">
                    {[0, 1, 2, 3].map(i => <div key={i} className={`w-4 h-4 rounded-full border border-white/20 pin-dot ${i < pin.length ? 'active' : ''}`}></div>)}
                </div>
            </div>
            <div className="w-full max-w-xs grid grid-cols-3 gap-x-6 gap-y-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => <button key={num} onClick={() => handlePress(num.toString())} className="w-16 h-16 rounded-full bg-white/5 text-2xl font-light text-white hover:bg-white/10 active:bg-neon/20 transition-all mx-auto">{num}</button>)}
                <div className="w-16 h-16"></div>
                <button onClick={() => handlePress("0")} className="w-16 h-16 rounded-full bg-white/5 text-2xl font-light text-white hover:bg-white/10 active:bg-neon/20 transition-all mx-auto">0</button>
                <button onClick={() => setPin(pin.slice(0, -1))} className="w-16 h-16 rounded-full text-white/50 active:text-white transition-all mx-auto"><Icon name="delete" size={24} /></button>
            </div>
        </div>
    );
};

export const SimpleLoader = () => (
    <div className="h-full w-full flex flex-col items-center justify-center space-y-4 animate-fade-in"><div className="w-8 h-8 border-2 border-white/10 border-t-neon rounded-full animate-spin"></div></div>
);

export const TransactionDetail = ({ tx, onClose }) => {
    const isIncome = tx.amount > 0;
    const isCtp = tx.merchant.includes("Ctp");
    let iconName = isIncome ? "arrowUpRight" : "arrowUpRight";
    let iconColor = isIncome ? "text-green-400" : "text-white";
    let bgIcon = isIncome ? "bg-green-500/10" : "bg-white/10";
    if (isCtp) { iconName = "bus"; iconColor = "text-purple-400"; bgIcon = "bg-purple-500/10"; }
    else if (tx.category === 'Alimentation') { iconName = "shoppingBag"; iconColor = "text-yellow-400"; bgIcon = "bg-yellow-500/10"; }

    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto transition-opacity" onClick={onClose}></div>
            <div className="w-full h-[85vh] sm:h-auto sm:max-w-md bg-[#121214] rounded-t-3xl sm:rounded-3xl p-6 pointer-events-auto animate-slide-up flex flex-col relative overflow-hidden">
                <div className="flex justify-between items-center mb-8">
                    <button onClick={onClose} className="p-2 bg-white/5 rounded-full"><Icon name="chevronLeft" /></button>
                    <span className="text-sm font-medium text-gray-400">Détails</span><div className="w-9"></div> 
                </div>
                <div className="flex flex-col items-center mb-8">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${bgIcon}`}><Icon name={iconName} size={32} className={iconColor} /></div>
                    <h2 className="text-3xl font-bold mb-1">{formatRON(tx.amount)}</h2>
                    <p className="text-gray-400 text-sm">{tx.merchant}</p>
                    <div className="mt-4 px-3 py-1 bg-green-500/20 text-green-400 text-[10px] font-bold uppercase rounded-full flex items-center gap-1"><Icon name="check" size={10} /> Complété</div>
                </div>
                <div className="space-y-4 border-t border-white/5 pt-6 flex-1">
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Statut</span><span>Paiement accepté</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Date</span><span>{formatDate(tx.date).full}</span></div>
                    <div className="flex justify-between items-center py-2"><span className="text-gray-500 text-sm">Heure</span><span className="text-xl font-bold text-white bg-white/5 px-3 py-1 rounded-lg border border-white/10 shadow-[0_0_10px_rgba(255,255,255,0.05)]">{formatDate(tx.date).time}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Catégorie</span><span>{tx.category}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Référence</span><span className="font-mono text-xs text-gray-400">#{tx.id.toUpperCase()}</span></div>
                </div>
            </div>
        </div>
    );
};

export const FunctionalModal = ({ type, onClose, onConfirm }) => {
    const [val, setVal] = useState('');
    const isTransfer = type === 'transfer';
    const title = isTransfer ? 'Nouveau Virement' : 'Change Devise';
    const btnLabel = isTransfer ? 'Envoyer' : 'Convertir';

    const handleSubmit = () => {
        if(!val) return;
        const amount = parseFloat(val);
        if(amount > 0) { onConfirm(amount, isTransfer ? 'Virement Sortant' : 'Frais de Change', isTransfer ? 'Virement' : 'Services'); onClose(); }
    };

    return (
         <div className="fixed inset-0 z-50 flex items-end justify-center pointer-events-none">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm pointer-events-auto" onClick={onClose}></div>
            <div className="w-full bg-[#121214] rounded-t-3xl p-6 pointer-events-auto animate-slide-up pb-10">
                <div className="flex justify-between items-center mb-6"><h3 className="text-xl font-bold">{title}</h3><button onClick={onClose}><Icon name="x" /></button></div>
                <div className="space-y-4">
                    {isTransfer && <input placeholder="IBAN du bénéficiaire" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-neon transition" />}
                    <div className="relative">
                        <input type="number" placeholder="0.00" value={val} onChange={e => setVal(e.target.value)} className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white text-2xl font-mono outline-none focus:border-neon transition" />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">RON</span>
                    </div>
                    <button onClick={handleSubmit} className="w-full py-4 bg-neon text-black font-bold rounded-xl hover:bg-neon/90 transition shadow-[0_0_20px_rgba(0,240,255,0.3)]">{btnLabel}</button>
                </div>
            </div>
         </div>
    );
};
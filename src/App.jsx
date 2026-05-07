import React, { useState, useEffect } from 'react';
import { INITIAL_DATA, generateId } from './utils';
import { Icon } from './components/Icons';
import { LoadingScreen, PinScreen, SimpleLoader, TransactionDetail, FunctionalModal } from './components/UI';
// IMPORT MODIFIÉ ICI POUR INCLURE StatsPage
import { Dashboard, CardsPage, ProfilePage, StatsPage } from './components/Views';
import { GhostPanel } from './components/Ghost';

const App = () => {
    const [username, setUsername] = useState(INITIAL_DATA.username);
    const [balance, setBalance] = useState(INITIAL_DATA.balance);
    const [transactions, setTransactions] = useState(INITIAL_DATA.transactions);
    const [activeTab, setActiveTab] = useState('home');
    
    const [isBooting, setIsBooting] = useState(true);
    const [isLocked, setIsLocked] = useState(true);
    const [isTabLoading, setIsTabLoading] = useState(false);
    
    const [isGhostOpen, setIsGhostOpen] = useState(false);
    const [selectedTx, setSelectedTx] = useState(null);
    const [activeAction, setActiveAction] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => setIsBooting(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const saved = localStorage.getItem('neobank_react_v3');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if(parsed.balance !== undefined) setBalance(parsed.balance);
                if(parsed.transactions) setTransactions(parsed.transactions);
                if(parsed.username) setUsername(parsed.username);
            } catch(e) {}
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('neobank_react_v3', JSON.stringify({ balance, transactions, username }));
    }, [balance, transactions, username]);

    const handleTabChange = (newTab) => {
        if (newTab === activeTab) return;
        setIsTabLoading(true);
        setTimeout(() => { setActiveTab(newTab); setIsTabLoading(false); }, 400); 
    };

    const addTransaction = (tx) => {
        setTransactions(prev => [tx, ...prev]);
        setBalance(prev => prev + tx.amount);
    };

    const handleFunctionalAction = (amount, merchantName, catName) => {
        addTransaction({ id: generateId(), merchant: merchantName, category: catName, amount: -amount, date: new Date().toISOString() });
    };

    const handleUpdateSettings = (newName, newBalance) => {
        if(newName) setUsername(newName);
        if(!isNaN(newBalance)) setBalance(newBalance);
    };

    if (isBooting) return <LoadingScreen />;
    if (isLocked) return <PinScreen onUnlock={() => setIsLocked(false)} />;

    return (
        <div className="h-screen flex flex-col relative font-sans text-gray-100 bg-darkBg">
            <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[50%] bg-blue-900/10 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[50%] bg-purple-900/10 rounded-full blur-[80px]"></div>
            </div>

            <main className="flex-1 overflow-y-auto no-scrollbar p-5 pt-10 z-10 relative">
                 {isTabLoading ? <SimpleLoader /> : (
                     <>
                        {activeTab === 'home' && <Dashboard username={username} balance={balance} transactions={transactions} onAction={setActiveAction} onOpenGhost={() => setIsGhostOpen(true)} onTxClick={setSelectedTx} />}
                        {activeTab === 'card' && <CardsPage username={username} />}
                        {/* GESTION DE LA PAGE STATS ICI */}
                        {activeTab === 'stats' && <StatsPage transactions={transactions} />}
                        {activeTab === 'user' && <ProfilePage username={username} balance={balance} onSaveSettings={handleUpdateSettings} />}
                     </>
                 )}
            </main>

            <nav className="glass-panel border-t border-white/5 pb-8 pt-4 px-8 rounded-t-3xl z-20 relative">
                <div className="flex justify-between items-center">
                    {[
                        { id: 'home', icon: 'home' },
                        { id: 'card', icon: 'creditCard' },
                        { id: 'stats', icon: 'barChart' },
                        { id: 'user', icon: 'user' }
                    ].map(tab => (
                        <button 
                            key={tab.id} 
                            onClick={() => handleTabChange(tab.id)} 
                            className={`p-2 transition active:scale-90 ${activeTab === tab.id ? 'text-neon' : 'text-gray-600 hover:text-gray-400'}`}
                        >
                            <Icon name={tab.icon} size={24} />
                        </button>
                    ))}
                </div>
            </nav>

            {selectedTx && <TransactionDetail tx={selectedTx} onClose={() => setSelectedTx(null)} />}
            {activeAction && activeAction !== 'scan' && <FunctionalModal type={activeAction} onClose={() => setActiveAction(null)} onConfirm={handleFunctionalAction} />}
            {activeAction === 'scan' && (
                <div className="fixed inset-0 z-50 bg-black flex items-center justify-center pointer-events-auto">
                    <p className="text-white text-sm animate-pulse">Recherche caméra...</p>
                    <button onClick={() => setActiveAction(null)} className="absolute top-10 right-10 text-white p-4"><Icon name="x"/></button>
                </div>
            )}
            
            <GhostPanel 
                isOpen={isGhostOpen} onClose={() => setIsGhostOpen(false)} balance={balance} setBalance={setBalance} transactions={transactions}
                setTransactions={setTransactions} addTransaction={addTransaction} username={username} setUsername={setUsername}
            />
        </div>
    );
};

export default App;
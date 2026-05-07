export const formatRON = (amount) => new Intl.NumberFormat('ro-RO', { style: 'currency', currency: 'RON' }).format(amount);

export const generateId = () => Math.random().toString(36).substr(2, 9);

export const formatDate = (isoString) => {
    const date = new Date(isoString);
    return {
        time: date.toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'}),
        full: date.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    };
};

export const INITIAL_DATA = {
    username: "Clément LQ",
    balance: 267.50,
    transactions: [
        { id: 'tx1', merchant: 'Mega Image', category: 'Alimentation', amount: -45.50, date: new Date().toISOString() },
        { id: 'tx2', merchant: 'Starbucks', category: 'Alimentation', amount: -18.00, date: new Date(Date.now() - 86400000 * 0.2).toISOString() },
        { id: 'tx3', merchant: 'Bolt', category: 'Transport', amount: -22.30, date: new Date(Date.now() - 86400000).toISOString() },
        { id: 'tx11', merchant: 'Salaire', category: 'Revenus', amount: 4500.00, date: new Date(Date.now() - 86400000 * 10).toISOString() }
    ]
};
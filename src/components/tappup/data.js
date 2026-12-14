// Dados de demonstração das telas do TappUP (fictícios, só para ilustrar).
export const STORE = { name: 'MeetCoffe', initials: 'MC', owner: 'Marina' }

export const brl = (v) => 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.')

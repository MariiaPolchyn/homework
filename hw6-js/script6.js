let suits = ['spade', 'heart', 'diamond', 'club'];
let values = [6, 7, 8, 9, 10, 'jack', 'queen', 'king', 'ace'];
let cards = [];
for (const suit of suits) {
    for (const value of values) {
        const card = { cardSuit: suit, value: value };
        if (suit === 'spade' || suit === 'club') {
            card.color = 'black';
        } else {
            card.color = 'red';
        }
        cards.push(card);
    }
}
console.log(cards);
console.log(cards.find(card => card.cardSuit === 'spade' && card.value === 'ace'));
console.log(cards.filter(card => card.value === 6));
console.log(cards.filter(card => card.color === 'red'));
console.log(cards.filter(card => card.cardSuit === 'diamond'));
console.log(cards.filter(card => card.cardSuit === 'club' && (card.value === 9 || card.value === 'jack' || card.value === 'queen' || card.value === 'king' || card.value === 'ace')));

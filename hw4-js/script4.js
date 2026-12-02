function exchange(sumUAH,currencyValues,exchangeCurrency){
    for(const item of currencyValues){
        if (item.currency === exchangeCurrency){
            return sumUAH / item.value;
        }
    }
}
console.log(exchange(10000, [{ currency: 'USD', value: 45 }, { currency: 'EUR', value: 50 }], 'EUR'));
console.log(exchange(4500, [{ currency: 'USD', value: 45 }, { currency: 'EUR', value: 50 }], 'USD'));

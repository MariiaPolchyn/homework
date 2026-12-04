 const exchange = (sumUAH, currencyValues, exchangeCurrency) => {
     for (const item of currencyValues) {
         if (item.currency === exchangeCurrency) {
             return sumUAH / item.value;
         }
     }
     return 'валюта не знайдено';
 };
  console.log(exchange(4500, [{ currency: 'USD', value: 45 }, { currency: 'EUR', value: 50 }], 'USD'));
  console.log(exchange(1000, [{ currency: 'USD', value: 45 }, { currency: 'EUR', value: 50 }], 'PLN'));


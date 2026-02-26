import Freecurrencyapi from '@everapi/freecurrencyapi-js';
const freecurrencyapi = new Freecurrencyapi(
  'fca_live_HYHtmi7rkHZfTWiXk3qrJUumgqJMxrtfey7JbQo5',
);

//convert update=====================
export const convertCurrency = async (formCurr, toCurr, units = 1) => {
  const res = await freecurrencyapi.latest({
    base_currency: formCurr,
    currencies: toCurr,
  });

  const multi = +res.data[toCurr].toFixed(2);

  return multi * units;
};

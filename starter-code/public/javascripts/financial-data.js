const stockInfo = axios.create({
  baseURL: 'http://api.coindesk.com/v1/bpi'
});

const stockTicket = '/historical/close.json';

stockInfo
  .get(`${stockTicket}`)
  .then((response) => {
    printTheChart(response.data.bpi);
  })
  .catch((error) => console.log(error));

const getInterval = (from, to) => {
  return stockInterval = `/historical/close.json?start=${from}&end=${to}`;
};

stockInfo
  .get(`${stockTicket}`)
  .then((response) => {
    printTheChart(response.data.bpi);
    console.log(response.data.bpi);
  })
  .catch((error) => {
    console.log(error);
  });

document.getElementById('search').onclick = function() {
  const from = document.getElementById('from').value;
  const to = document.getElementById('to').value;
  getInterval(from, to);
};

const printTheChart = (stockData) => {
  const stockDate = Object.keys(stockData);
  const stockValue = Object.values(stockData);
  console.log('stockdate', stockDate);

  const ctx = document.getElementById('myChart').getContext('2d');
  const chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: stockDate,
      datasets: [
        {
          label: 'Stock Chart',
          backgroundColor: 'rgb(255, 99, 132)',
          borderColor: 'rgb(255, 99, 132)',
          data: stockValue
        }
      ]
    }
  });
};

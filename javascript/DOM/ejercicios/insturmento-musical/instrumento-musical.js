// clasificador de instrumento musicales

const instrumentsArr = [
    { category: 'woodwinds', instrument: 'Flute', price: 500 },
    { category: 'woodwinds', instrument: 'Clarinet', price: 200 },
    { category: 'woodwinds', instrument: 'Oboe', price: 4000 },
    { category: 'brass', instrument: 'Trumpet', price: 200 },
    { category: 'brass', instrument: 'Trombone', price: 300 },
    { category: 'brass', instrument: 'French Horn', price: 4300 },
    { category: 'percussion', instrument: 'Drum Set', price: 500 },
    { category: 'percussion', instrument: 'Xylophone', price: 3000 },
    { category: 'percussion', instrument: 'Cymbals', price: 200 },
    { category: 'percussion', instrument: 'Marimba', price: 3000 },
];

const selectContainer = document.querySelector('select');
const productsContainer = document.querySelector('.products-container');

/** function instrumentCards(instrumentCategory) {
    const result = [];
    if (instrumentCategory === 'all') {
        return instrumentsArr;
    }
    instrumentsArr.forEach((e) => {
        if (e.category === instrumentCategory) {
            result.push(e);
        }
    });
    console.log(result);
    return result;
} **/

function instrumentCards(instrumentCategory) {
    const filteredArr =
        instrumentCards === 'all'
            ? instrumentsArr
            : instrumentsArr.filter(
                  ({ category }) => category === instrumentCategory,
              );

    return filteredArr.map(
        ({ instrument, price }) =>
            `<div class='card'><h2>${instrument}</h2><p>$${price}</p></div>`,
    );
}

selectContainer.addEventListener('change', (e) => {
    productsContainer.innerHTML = instrumentCards(selectContainer.value).join(
        '',
    );
});

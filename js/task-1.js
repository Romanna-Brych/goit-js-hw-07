const categorisEl = document.querySelector('#categories');
const itemEl = document.querySelectorAll('.item');

console.log(`Number of categories: ${itemEl.length}`);

itemEl.forEach(item => {
  const title = item.querySelector('.categories-item-title').textContent;
  const elementsCount = item.querySelector('.categories-list');
  console.log(`Category: ${title}`);
  console.log(`Elements: ${elementsCount.children.length}`);
});

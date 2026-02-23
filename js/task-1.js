// 1) Знаходимо список категорій
const categoriesList = document.querySelector('#categories');

// 2) Знаходимо всі категорії (li.item)
const categoriesItems = categoriesList.querySelectorAll('li.item');

// Виводимо кількість категорій
console.log(`Number of categories: ${categoriesItems.length}`);

// 3) Для кожного li.item беремо h2 і кількість вкладених li
categoriesItems.forEach((item) => {
  const title = item.querySelector('h2').textContent;
  const elementsCount = item.querySelectorAll('ul > li').length; 
 
  console.log(`Category: ${title}`);
  console.log(`Elements: ${elementsCount}`);
});
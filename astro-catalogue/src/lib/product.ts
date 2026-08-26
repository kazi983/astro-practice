export type PriceSortOrder = 'priceAsc' | 'priceDesc';

interface FilterProductsOptions {
  filterOutOutOfStock?: boolean;
  categories?: string[];
  sortBy?: PriceSortOrder;
}

export function sortAndDisplayProducts(
  form: HTMLFormElement,
  productElement: NodeListOf<HTMLElement>,
) {
  const formData = new FormData(form);

  const selectedSort = formData.get('sort');
  const selectedItemStatus = formData.get('itemStatus');
  const selectedCategories = formData.getAll('category');

  // Sort by price
  const productContainer = document.querySelector('#productContainer');

  if (productElement && productContainer && selectedSort) {
    const sortedElements = [...productElement].sort((a, b) => {
      const priceA = Number(a.getAttribute('data-price'));
      const priceB = Number(b.getAttribute('data-price'));

      if (selectedSort === 'priceAsc') {
        return priceA - priceB;
      }

      if (selectedSort === 'priceDesc') {
        return priceB - priceA;
      }

      return 0;
    });

    sortedElements.forEach((card) => {
      productContainer.appendChild(card);
    });
  }

  // Filter
  productElement?.forEach((element) => {
    let isFiltered = false;

    // Filter by stock
    const inStock = element.getAttribute('data-in-stock');

    if (selectedItemStatus === 'inStock' && inStock === 'false') {
      isFiltered = true;
    }

    // Filter by categories
    const category = element.getAttribute('data-category');

    if (!(selectedCategories.length === 0 || selectedCategories.includes(category ?? ''))) {
      isFiltered = true;
    }

    if (isFiltered) {
      element.classList.add('hidden');
    } else {
      element.classList.remove('hidden');
    }
  });
}

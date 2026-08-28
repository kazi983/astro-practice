export type PriceSortOrder = 'priceAsc' | 'priceDesc';

/**
 *
 * Sort by a selected price option.
 * @param form - A HTMLFormElement includes sort input elements.
 * @param productElement - A list of HTMLElement of products.
 * @param container - A parent HTMLElement of the productElements
 */
export function sortAndDisplayProducts(
  form: HTMLFormElement,
  productElement: NodeListOf<HTMLElement>,
  container: HTMLElement,
) {
  const formData = new FormData(form);
  const selectedSort = formData.get('sort');

  // Sort by price

  if (selectedSort) {
    const direction = selectedSort === 'priceAsc' ? 1 : -1;
    const elementWithPrice = [...productElement].map((card) => ({
      card,
      price: Number(card.getAttribute('data-price')),
    }));

    elementWithPrice.sort((a, b) => (a.price - b.price) * direction);

    // Reorder the cards in the DOM by moving each card to the end in sorted order.
    elementWithPrice.forEach(({ card }) => {
      container.appendChild(card);
    });
  }
}

/**
 * Filter by selected stock options and categories.
 * @param form - HTMLFormElement includes itemStatus and category input elements.
 * @param productElement - A list of HTMLElement of products.
 */
export function filterAndDisplayProducts(
  form: HTMLFormElement,
  productElement: NodeListOf<HTMLElement>,
) {
  const formData = new FormData(form);
  const selectedItemStatus = formData.get('itemStatus');
  const selectedCategories = formData.getAll('category');

  // Filter
  productElement.forEach((element) => {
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

# Hosted link

[Link](https://201final-kazi.netlify.app/)

# Approach I Chose

I chose dynamic routes using `[slug].astro` with `getStaticPaths()` for the product pages.

# Why I Chose It

I chose this approach because dynamic routing is one of Astro's useful features, and I wanted to become more familiar with how it works. With this approach, multiple product pages can be generated based on the product data. 

# Benefits Over the Alternatives

Compared with manually authored static pages, dynamic routing makes it easier to add new products. Instead of creating a new file for each product, I only need to add the product data to the JSON file. This makes the project easier to maintain as the number of products grows.

Category-based routing can also use dynamic routing and provide similar benefits, but it is more suitable when the URL structure needs to represent product categories. For example, if I add category tabs to the header, category-based routing would be a good fit. In this project, because each product has its own unique slug, a simple `[slug].astro` route is a better fit. 

# Limitations and Trade-offs

With this approach, the site needs to be rebuilt and deployed when new product pages are added or existing product data is changed. Therefore, this approach is less suitable for websites where content needs to be updated frequently. 

For example, if this were a blog site where articles were frequently edited or added, I would need to rebuild and deploy the site each time for the changes to appear on the live site. A server-side rendering approach or a CMS-based solution would be more suitable for that use case.

# Other thoughts - Filtering Attempt

I also tried to implement filtering using query parameters on the index page, but it did not work as I expected. This was because the project uses static site generation. In this setup, the Astro code inside `---` is executed only at build time, so the page generation logic does not dynamically respond to query parameters at runtime. 

This experience helped me understand one of the trade-offs of static site generation. I did not have enough time to try the SSR approach for this project, but I would like to explore it in the future to better understand how it could handle dynamic filtering.

## Intended Flow

1. [Client] Display the index page.
2. [Client] Run the filter function on the client and create the filtered product list.
3. [Client] Update only the product components with the filtered products.

## Actual Result

0. [Build] The index page is generated at build time.
1. [Client] Display the index page.
2. [Client] The filter function runs in the browser.
3. [Client] The client cannot re-run the Astro page generation logic.
    --> Therefore, the Astro product components cannot be regenerated based on the filtered data.

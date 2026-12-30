# Wig storefronts

Five storefront studies with product filters, example currency conversion and cart review. Stock, prices and exchange rates are illustrative.

## Run locally

Download the repository, extract it and open `index.html` in a modern browser. No install or account is needed for the browser examples.

## Examples

- [Hairplug](hairplug.html)
- [FrostyStylez](frostystylez.html)
- [Velvety Hair](velvetyhair.html)
- [CurlyGrily](curlygrily.html)
- [Wigs · Currency lab](wigs-storefronts.html)

## Additional source

- `react/CurrencyContext.jsx` — Currency provider extracted from the React store. Use with React and a JSX bundler. Rates are fixed samples.
- `react/variant-cart.js` — Adapted variant-aware cart update. Pass a React state setter.

## Scope

This public portfolio edition demonstrates selected interactions with sample data. Some examples were rebuilt for offline use. External integrations, customer records and production settings are excluded.

Muhammad Hammad Ali

## More code

[React and Node shop](react-shop) adapts the original Hairplug product card and currency provider with new local illustrations and a sample catalogue. The server validates items and calculates totals from its own prices.

Use Node 22.12 or newer in the react-shop directory. Run `npm install`, `npm test`, `npm run build` and `npm start`. Open localhost on port 4170. Select a style for length options or use quick add. No payment or supplier connections are configured.

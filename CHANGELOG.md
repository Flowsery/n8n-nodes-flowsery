# Changelog

## 0.3.1

- The credential help says that an API token covers every website in one account.

## 0.3.0

- Track Payment takes Customer IP and Customer User Agent, the buyer's IP and User-Agent at checkout for a server-side call that cannot match the payment to a visitor. Flowsery keeps only the country, browser, OS and device it resolves from them.
- Track Payment takes Timezone, like Track Goal.
- Breakdown, Timeseries and Issue Get Many take Offset. Goal Get Many takes Limit and Offset.

## 0.2.0

- Overview, Timeseries, Breakdown and Goal Get Many take the 20 `filter_*` report filters, with the value formats in the field help.
- Limit fields are capped at the API maximum of 1000.
- Track Payment says the currency defaults to USD and that a repeated transaction id is rejected with a 409.

## 0.1.1

- First release published from GitHub Actions with npm provenance.

## 0.1.0

- Initial release.

# WhatsApp Business: greeting and quick replies

For the owner's WhatsApp Business number, +62 851-2803-5359. Every fact here is
owner-confirmed (see `specs/confirmed-facts.json` and the Sales OS fact sheet,
`src/lib/icp/mci-facts.ts`). Do not add a claim that is not confirmed there.

How to add one: Settings → Business tools → Quick replies → + → paste the
message, type the shortcut, save. In a chat, type `/` and pick it.

Not covered, because the owner has not confirmed them yet: payment terms, shipping
times and freight costs, lead times above 100 pairs, and custom samples from a
buyer's photo. Answer those by hand.

## Greeting message (automatic, first chat)

Settings → Business tools → Greeting message → Recipients: Everyone not in address book.

```
Thank you for contacting MCI Eyelashes.

Have you chosen your styles from our catalogue? Please send me the style codes (for example IBC 1044) and I will send you the prices.

Catalogue: https://www.mci-eyelashes.com/MCI-Eyelashes-Catalogue-2026-v6.pdf
```

## Quick replies

`/catalog`
```
Here is our catalogue with all 234 styles:
https://www.mci-eyelashes.com/MCI-Eyelashes-Catalogue-2026-v6.pdf

Every style has a code under its photo (for example IBC 1044). Send me the codes you like and I will send you the prices.
```

`/price`
```
Prices depend on the style and the material, so I quote per style. Please send me the style codes from the catalogue and how many pairs of each, and I will send you the prices for exactly those styles.
```

`/range`
```
As a guide, prices are USD 0.65 to 0.85 per pair for 100 pairs per style, depending on the style and material. Send me your style codes and I will give you the exact price for each one.
```

`/moq`
```
Minimum order is 100 pairs per style. You can mix different styles in one order. The same minimum applies to private label and custom packaging.
```

`/sample`
```
Samples of any style in our catalogue are free. You only pay for the shipping. Send me the style codes you want to try and your full address, and I will check the shipping cost to your country.
```

`/time`
```
Production for a 100-pair order takes 5 working days. For bigger orders, tell me the quantity and I will confirm the timeline.
```

`/private`
```
Yes, we do private label: your brand on the lashes and custom packaging (boxes, trays, inserts and gift sets). Minimum is 100 pairs per style, the same as a normal order. Send me your logo and the styles you want and I will prepare a quote.
```

`/materials`
```
We have four collections:
- Soft Touch: Korean synthetic fiber, lightweight for everyday wear
- 3D Luxe: multi-layer 3D volume for bridal, editorial and events
- Faux Mink: protein silk, the mink look without real mink
- Human Hair Classic: 100% sterilized human hair, the most natural look

All are handmade. The catalogue shows every style:
https://www.mci-eyelashes.com/MCI-Eyelashes-Catalogue-2026-v6.pdf
```

`/where`
```
Our lashes are handmade in Purbalingga, Indonesia, by partner workshops that I manage. You deal with me from the first sample to shipping.
```

`/video`
```
If you want to see where your lashes are made, I can do a live video call from the partner workshop floor in Purbalingga. Tell me a day and time that works for you.
```

`/ship`
```
We ship worldwide. Please send me your full address and the order you have in mind, and I will check the shipping cost and options to your country.
```

`/order`
```
Here is how an order works:
1. Send me the style codes and the number of pairs for each (minimum 100 per style)
2. I send you the prices
3. Once you confirm, I send the payment details
4. Production takes 5 working days for 100 pairs
5. I ship and send you the tracking number
```

`/follow`
```
Hi, just checking in. Have you had a chance to look at the catalogue? If you send me the style codes you like, I will send you the prices.
```

`/thanks`
```
Thank you for your order. I will keep you updated at every step and send the tracking number as soon as it ships.
```

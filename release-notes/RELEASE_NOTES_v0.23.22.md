# Stream Shell 0.23.22

- Settings owns navigation to Subscriptions and binds its form to the Subscriptions contract. Subscriptions now renders from explicit inputs and serializes configuration writes.
- Settings and Wide Finance use the shared store for prices and billing intervals.
- The Dashboard dependency cycle now contains five domains. Regression coverage exercises overlapping open requests and queued edits to different fields.

Apply this patch over 0.23.21 and reload the extension.

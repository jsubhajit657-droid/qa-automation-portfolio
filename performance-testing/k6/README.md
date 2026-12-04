# k6 Performance Testing

A small, conservative smoke-load example against the public JSONPlaceholder practice API. This is a learning sample, not a production capacity benchmark. Run only against systems you own or are explicitly authorized to test.

## Run
Install k6, then run:

```bash
k6 run smoke-test.js
```

The script uses a low virtual-user count and short duration. Review latency and HTTP failure thresholds in the console output.

# meta-glasses-test-app

A Web App for Meta Ray-Ban Display (MRBD) glasses: a live compass that reads
heading from the glasses' orientation sensor.

## Platform notes

- Fixed 600x600px viewport, no scrolling.
- No mouse/touch/keyboard. Navigation arrives as `ArrowUp/Down/Left/Right` +
  `Enter` key events (from Neural Band or the temple captouch strip). Every
  interactive element must be reachable via `.focusable` + D-pad navigation.
- Sensor access (`DeviceOrientationEvent`) requires a user gesture to request
  permission, so the app starts on an "Enable Compass" button.

## Testing locally

Open `index.html` in a browser (or serve the directory) and use arrow keys +
Enter. Set the viewport to 600x600 in devtools to match the glasses display.

## Deploying to the glasses

1. Host this directory over HTTPS (e.g. GitHub Pages).
2. In the Meta AI app: Settings > App Info > tap the app version 5x to enable
   Developer Mode.
3. App Settings > App Connections > Web Apps > Add a Web App, then enter the
   hosted URL.
4. Launch the app from the MRBD app grid.

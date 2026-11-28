# On Android a `backgroundSize` with one `auto` axis fills the view

![Build](https://github.com/YevheniiKotyrlo/rn-android-background-size-one-auto-axis/workflows/Pre%20Merge%20Checks/badge.svg)

React Native 0.90.0-nightly-20261127-7a2d1d257, from the [React Native reproducer template](https://github.com/react-native-community/reproducer-react-native). `App.tsx` renders two white 200x100 Views, each with `backgroundImage: 'linear-gradient(#ff0000, #0000ff)'` and `backgroundRepeat: 'no-repeat'`:

1. with `backgroundSize: '20px auto'`;
2. with `backgroundSize: '20px 100%'`, which CSS sizes the same, since a gradient has no natural size and an `auto` axis then takes 100%.

## Steps

By hand, on an Android device:

1. Build and install the release APK: `cd ReproducerApp && yarn install && cd android && ./gradlew assembleRelease && adb install -r app/build/outputs/apk/release/app-release.apk`.
2. Open the app. The second View shows a 20-point gradient strip at its left edge on white; the first is filled with the gradient edge to edge.

Scripted: `./reproduce.sh`, with one Android device attached, builds and installs the app, takes a screenshot, and reads the colour of each View 10 points and 100 points from its left edge, half way down. It exits 1 while the `20px auto` View shows the gradient at both points and the `20px 100%` View shows it at 10 points alone, 0 once the `20px auto` View draws the same strip, and 2 when a step fails. The screenshot lands in `screenshot.png`.

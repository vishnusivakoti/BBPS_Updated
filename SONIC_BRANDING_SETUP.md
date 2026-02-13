# Sonic Branding Audio Setup

## Required Audio File

Place your sonic branding audio file in the `public` folder with the name:
```
sonic-branding.mp3
```

## Audio Requirements

- **Format**: MP3
- **Duration**: 2-3 seconds recommended
- **Quality**: High quality audio
- **Characteristics**: Should maintain consistent tone, tempo, and overall audio characteristics across all platforms

## File Location

```
one-india-pay-ui/
└── public/
    └── sonic-branding.mp3  <-- Place your audio file here
```

## Usage

The audio will automatically play when the payment success modal is displayed, reinforcing the "B Assured" brand identity.

## Testing

After placing the audio file, test the payment flow:
1. Fetch a bill
2. Confirm payment
3. The sonic branding audio should play simultaneously with the "B Assured" logo display on the success screen

## Browser Compatibility

Note: Some browsers may block autoplay audio. Users may need to interact with the page first for the audio to play automatically.

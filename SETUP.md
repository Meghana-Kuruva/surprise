# Setup Instructions

## Required Media Files

To make the surprise feature work, you need to add the following files to the `public` folder:

### 1. Images for Gallery
Add your birthday images to the `public` folder with names:
- `img1.jpg`
- `img2.jpg`
- `img3.jpg`
- `img4.jpg`
- `img5.jpg`
- `img6.jpg`

You can replace these with any images you want. The component will create a beautiful gallery with these images.

### 2. Video File
Add your video file to the `public` folder:
- `aa_7.mp4` - This is the special video surprise

### 3. Audio File (Optional)
If you want background music:
- `birthday.mp3` - Background music (already referenced, add if needed)

## How It Works

1. **Initial State**: Birthday greeting with a button "💌 Click to Reveal Your Surprise"

2. **First Click**: Shows an interactive image gallery with:
   - Large main image display
   - Previous/Next navigation buttons
   - Thumbnail strip for quick image selection
   - Image counter showing current position
   - "See Your Next Surprise" button

3. **Second Click**: Shows the video surprise with:
   - Full HD video player with controls
   - Custom styling and animations
   - Close button to return

4. **All Styled With**: Pure CSS gradients, animations, and smooth transitions

## Customization

You can easily customize:
- Image paths in the `images` array (line 25-31 in BirthdayHome.jsx)
- Colors and gradients in the `styles` object
- Animation speeds and effects in BirthdayHome.css
- Text messages and emojis throughout

## Run the App

```bash
npm run dev
```

Then open your browser and enjoy the interactive birthday surprise!

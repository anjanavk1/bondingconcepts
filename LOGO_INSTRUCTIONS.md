# How to Add Your Logo

The header has been updated to display your logo. To complete the integration:

## Step 1: Save Your Logo Image

1. Take the logo image you provided (the gold "B" with crown)
2. Save it as `logo.png` in the project's `public` folder
3. Full path should be: `c:\Users\anjan\Downloads\bonding-concepts-main\bonding-concepts-main\public\logo.png`

## Step 2: Verify

Once saved, the logo will automatically appear in the header. The page will hot-reload and you'll see:
- Your logo image on the left
- "Bonding Concepts" text next to it
- Both will be clickable and link to the home page

## Logo Specifications

The current styling expects:
- **Height**: 50px (width auto-scales)
- **Format**: PNG (with transparent background recommended)
- **File name**: `logo.png`
- **Location**: `public/` folder

## Alternative: If you want logo only (no text)

If you prefer to show only the logo without the "Bonding Concepts" text, you can:
1. Open `src/components/Header/Header.js`
2. Remove or comment out the line with `<span className={styles.logoText}>Bonding Concepts</span>`

The logo is already integrated in the code - you just need to place the image file!

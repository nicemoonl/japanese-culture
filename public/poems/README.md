# 百人一首 Poem Images

## Image Organization

Place your 100 poem card images in this directory with the following naming convention:

```
poem-001.jpg  (Poem #1)
poem-002.jpg  (Poem #2)
poem-003.jpg  (Poem #3)
...
poem-100.jpg  (Poem #100)
```

## Supported Formats

- `.jpg` (recommended)
- `.jpeg`
- `.png`
- `.webp`

## Image Specifications

- **Recommended Size**: 300x400px (3:4 aspect ratio)
- **File Size**: Keep under 500KB for optimal loading
- **Quality**: High quality images work best for the gallery view

## Fallback

If an image is missing, the application will automatically display a placeholder SVG with traditional Japanese poetry styling.

## Example Structure

```
public/poems/
├── poem-001.jpg
├── poem-002.jpg
├── poem-003.jpg
├── ...
└── poem-100.jpg
```

The gallery will automatically load and display all available images in the responsive grid layout.

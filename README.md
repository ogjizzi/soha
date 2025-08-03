# 💖 Romantic Friendship Day Website

A beautiful, multi-page romantic website dedicated to your girlfriend for Friendship Day, featuring pastel colors, smooth animations, and heartfelt messages.

## 🌟 Features

- **5 Beautiful Pages**: Welcome, Our Friendship, Adventures, Love Letter, and Final Surprise
- **Background Music**: Soft romantic music with mute/unmute toggle
- **Floating Elements**: Animated hearts and flowers
- **Image Gallery**: Modal popups for viewing photos
- **Responsive Design**: Works perfectly on mobile and desktop
- **Smooth Transitions**: Beautiful page transitions and animations
- **Touch Support**: Swipe navigation on mobile devices
- **Keyboard Navigation**: Arrow keys for page navigation

## 🎨 Customization Guide

### 1. Adding Your Own Photos

Replace the placeholder images in the `script.js` file:

```javascript
const imageGallery = {
    'first-memory': {
        src: 'YOUR_FIRST_MEMORY_PHOTO_URL_HERE',
        alt: 'Our First Memory'
    },
    'photo1': {
        src: 'YOUR_ADVENTURE_PHOTO_1_URL_HERE',
        alt: 'Adventure Photo 1'
    },
    'photo2': {
        src: 'YOUR_ADVENTURE_PHOTO_2_URL_HERE',
        alt: 'Adventure Photo 2'
    },
    'photo3': {
        src: 'YOUR_ADVENTURE_PHOTO_3_URL_HERE',
        alt: 'Adventure Photo 3'
    }
};
```

**Options for adding photos:**
- Upload to a cloud service (Google Drive, Dropbox, etc.) and use the sharing link
- Use a free image hosting service like Imgur
- Host the images on your own server
- Use placeholder services like Unsplash (currently used)

### 2. Customizing Messages

Edit the messages in `index.html`:

- **Welcome Page**: Change the title and message
- **Friendship Page**: Modify the story about your friendship
- **Adventures Page**: Update the description of your adventures
- **Love Letter Page**: Write your own heartfelt message
- **Final Surprise Page**: Customize the final message

### 3. Changing Background Music

Replace the music URL in `index.html`:

```html
<audio id="bgMusic" loop>
    <source src="YOUR_MUSIC_FILE_URL_HERE" type="audio/mp3">
</audio>
```

**Music options:**
- Upload to a cloud service and use the direct link
- Use royalty-free music from sites like Pixabay, Free Music Archive
- Host the music file on your own server

### 4. Customizing Colors

Modify the color scheme in `styles.css`:

```css
/* Main background gradient */
background: linear-gradient(135deg, #ffe6f2 0%, #f0e6ff 50%, #e6f3ff 100%);

/* Primary button colors */
background: linear-gradient(45deg, #ff69b4, #da70d6);

/* Title color */
color: #ff69b4;
```

## 🚀 How to Use

1. **Download/Clone** the files to your computer
2. **Customize** the content as described above
3. **Upload** to a web hosting service (GitHub Pages, Netlify, Vercel, etc.)
4. **Share** the link with your girlfriend!

## 📱 Mobile Optimization

The website is fully responsive and includes:
- Touch/swipe navigation
- Mobile-optimized layouts
- Touch-friendly buttons
- Proper viewport settings

## 🎵 Music Controls

- **Autoplay**: Music starts automatically (may be blocked by browsers)
- **Toggle**: Click the music icon in the bottom right to mute/unmute
- **Replay**: Use the "Replay Music" button on the final page
- **Keyboard**: Press spacebar to toggle music

## ⌨️ Keyboard Shortcuts

- **Arrow Right**: Next page
- **Arrow Left**: Previous page
- **Escape**: Close modal
- **Spacebar**: Toggle music

## 🎨 Design Features

- **Pastel Color Scheme**: Soft pinks, lavenders, and whites
- **Handwritten Fonts**: Dancing Script and Pacifico for a romantic feel
- **Floating Animations**: Hearts and flowers that float across the screen
- **Glitter Effect**: Subtle background sparkle animation
- **Smooth Transitions**: Beautiful page transitions with easing
- **Glass Morphism**: Semi-transparent content cards with blur effects

## 💝 Perfect for

- Friendship Day celebrations
- Anniversary surprises
- Valentine's Day gifts
- Just because moments
- Long-distance relationship surprises

## 🔧 Technical Details

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **Vanilla JavaScript**: No external dependencies
- **Responsive Design**: Mobile-first approach
- **Progressive Enhancement**: Works without JavaScript

## 📞 Support

If you need help customizing the website or have questions, feel free to ask! The code is well-commented and easy to modify.

---

**Made with 💖 for your special someone** 
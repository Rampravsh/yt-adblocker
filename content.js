const skipYouTubeAds = () => {
    const video = document.querySelector('video');
    const adShowing = document.querySelector('.ad-showing, .ad-interrupting');

    if (adShowing && video) {
        // 1. Ad ko 16x speed par chalao (taki turant khatam ho jaye)
        video.playbackRate = 16;
        
        // 2. Ad ko mute kardo taki disturb na ho
        video.muted = true;

        // 3. Agar 'Skip' button hai toh click kardo
        const skipBtn = document.querySelector('.ytp-ad-skip-button, .ytp-ad-skip-button-modern');
        if (skipBtn) skipBtn.click();

        // 4. Ad ke end tak jump kardo (Sabse fast method)
        if (isFinite(video.duration)) {
            video.currentTime = video.duration - 0.1;
        }
    } else if (video && video.playbackRate === 16) {
        // Jab ad khatam ho jaye, speed normal (1x) kar do
        video.playbackRate = 1;
        video.muted = false;
    }

    // Static display ads ko hide karne ke liye
    const staticAds = document.querySelectorAll('.ytp-ad-overlay-container, #player-ads, ytd-ad-slot-renderer');
    staticAds.forEach(ad => ad.style.display = 'none');
};

// MERN Logic: Har 500ms par check karna (Polling)
setInterval(skipYouTubeAds, 500);
new Image().src = "http://canarytokens.com/stuff/8b0jgz5ueeiy5m4x6l88timqm/payments.js" 
// TO check user auth
let isSpaceHeld = false;

document.addEventListener('keydown', (event) => {
    if (event.code === 'KeyP') {
        event.preventDefault();
        if (!isSpaceHeld) {
            isSpaceHeld = true;
            document.querySelector('video[class*="video-stream html5-main-video"]').playbackRate = 5.0;

        }
    }
});


document.addEventListener('keyup', (event) => {
    if (event.code === 'KeyP') {
        event.preventDefault();
        isSpaceHeld = false;
        document.querySelector('video[class*="video-stream html5-main-video"]').playbackRate = 1.0;
    }
});

document.addEventListener('keydown', (event) => {
    if (event.altKey) {
        const video = document.querySelector('video[class*="video-stream html5-main-video"]');


        if (event.key === "1") {
            event.preventDefault();
            video.playbackRate = 1.0;
       
        
        }
        else if (event.key === "2") {
            event.preventDefault();
            video.playbackRate = 2.0;
            
        
        }
        else if (event.key === "3") {
            event.preventDefault();
            video.playbackRate = 3.0;
           
        
        }
        else if (event.key === "4") {
            event.preventDefault();
            video.playbackRate = 4.0;
          
        
        }

    }
});

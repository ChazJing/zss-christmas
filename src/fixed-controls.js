// Guard the static gift's editing routes: clicks, keyboard, drag and drop.
// Hidden upstream controls are retained only as internal integration hooks.
const blocked = '[data-action="upload"],[data-action="share"],[data-action="export"],[data-action="greeting"],[data-action="greeting-done"],[data-action="remove"],[data-action="track"],[data-action="default-track"],[data-upload-input],[data-music-input],[data-caption-input],[data-greeting-input]';
const block = event => {
  if (event.target instanceof Element && event.target.closest(blocked)) {
    event.preventDefault(); event.stopImmediatePropagation();
  }
};
for(const type of ['click','input','change','keydown']) document.addEventListener(type,block,true);
for(const type of ['dragenter','dragover','drop']) document.addEventListener(type,event=>{
  event.preventDefault(); event.stopImmediatePropagation();
},true);

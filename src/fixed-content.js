// Runs in the browser inside the existing gift runtime. Cards are blobs in memory;
// no user content is uploaded or stored in IndexedDB.
const ZSSFixed = (async () => {
  const canvasCard = (text, slot) => new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 720;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 720, 720);
    gradient.addColorStop(0, slot ? '#233650' : '#39284d');
    gradient.addColorStop(1, '#0b1120');
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, 720, 720);
    ctx.strokeStyle = '#e5c28b'; ctx.lineWidth = 3;
    ctx.strokeRect(34, 34, 652, 652);
    ctx.strokeStyle = '#c7a57566'; ctx.lineWidth = 1;
    ctx.strokeRect(48, 48, 624, 624);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    ctx.fillStyle = '#f5dcae';
    if (slot) {
      ctx.font = '100px Georgia, serif';
      ctx.fillText('✦', 360, 278);
      ctx.font = '42px Georgia, serif';
      ctx.fillText('PHOTO ' + String(slot).padStart(2, '0'), 360, 420);
    } else {
      ctx.font = '48px "Microsoft YaHei", "PingFang SC", sans-serif';
      const tokens = /[\u3400-\u9fff]/.test(text) ? Array.from(text) : text.split(/\s+/);
      const separator = /[\u3400-\u9fff]/.test(text) ? '' : ' ';
      const lines = []; let line = '';
      for (const token of tokens) {
        const next = line ? line + separator + token : token;
        if (line && ctx.measureText(next).width > 520) { lines.push(line); line = token; }
        else line = next;
      }
      if (line) lines.push(line);
      ctx.fillText('✦', 360, 146);
      lines.forEach((part, j) => ctx.fillText(part, 360, 370 + (j - (lines.length - 1) / 2) * 72));
      ctx.font = '26px Georgia, serif';
      ctx.fillText('Merry Christmas', 360, 594);
    }
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('卡片生成失败')), 'image/png');
  });
  const photos = await Promise.all(CONFIG.photos.map(async (item, index) => {
    let blob;
    if (item.file) {
      const response = await fetch('./content/' + item.file);
      if (!response.ok) throw new Error('照片加载失败：' + item.file);
      blob = await response.blob();
    } else blob = await canvasCard('', item.slot || index + 1);
    return {id:'photo-944-'+index,kind:'photo',blob,caption:item.caption || '',added:index};
  }));
  const greetings = await Promise.all(CONFIG.greetings.map(async (text, index) => ({
    id:'greeting-944-'+index, kind:'photo', blob:await canvasCard(text, 0),
    caption:'Merry Christmas', added:CONFIG.photos.length+index
  })));
  // Interleave greetings with photographs so their positions are dispersed.
  const cards=[]; let gi=0;
  photos.forEach((photo, index) => {
    cards.push(photo);
    if (Math.floor((index+1)*greetings.length/photos.length)>gi) cards.push(greetings[gi++]);
  });
  let track=null;
  if (CONFIG.music) {
    const response=await fetch('./content/'+CONFIG.music);
    if (!response.ok) throw new Error('音乐加载失败');
    track=await response.blob();
  }
  return {cards,track};
})();
globalThis.__ZSS_FIXED = ZSSFixed;
const ready = ZSSFixed.then(() => ({music: CONFIG.playMusicOnFirstInteraction === true}));
globalThis.__xmasGiftReady = ready;

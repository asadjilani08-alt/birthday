let highestZ = 1;

class Paper {
  holdingPaper = false;
  screenTouchX = 0;
  screenTouchY = 0;
  screenX = 0;
  screenY = 0;
  prevScreenX = 0;
  prevScreenY = 0;
  velX = 0;
  velY = 0;
  rotation = Math.random() * 30 - 15;
  currentPaperX = 0;
  currentPaperY = 0;
  rotating = false;

  init(paper) {
    document.addEventListener('screenmove', (e) => {
      if(!this.rotating) {
        this.screenX = e.clientX;
        this.screenY = e.clientY;
        
        this.velX = this.screenX - this.prevScreenX;
        this.velY = this.screenY - this.prevScreenY;
      }
        
      const dirX = e.clientX - this.screenTouchX;
      const dirY = e.clientY - this.screenTouchY;
      const dirLength = Math.sqrt(dirX*dirX+dirY*dirY);
      const dirNormalizedX = dirX / dirLength;
      const dirNormalizedY = dirY / dirLength;

      const angle = Math.atan2(dirNormalizedY, dirNormalizedX);
      let degrees = 180 * angle / Math.PI;
      degrees = (360 + Math.round(degrees)) % 360;
      if(this.rotating) {
        this.rotation = degrees;
      }

      if(this.holdingPaper) {
        if(!this.rotating) {
          this.currentPaperX += this.velX;
          this.currentPaperY += this.velY;
        }
        this.prevScreenX = this.screenX;
        this.prevScreenY = this.screenY;

        paper.style.transform = `translateX(${this.currentPaperX}px) translateY(${this.currentPaperY}px) rotateZ(${this.rotation}deg)`;
      }
    })

    paper.addEventListener('mousedown', (e) => {
      if(this.holdingPaper) return; 
      this.holdingPaper = true;
      
      paper.style.zIndex = highestZ;
      highestZ += 1;
      
      if(e.button === 0) {
        this.screenTouchX = this.screenX;
        this.screenTouchY = this.screenY;
        this.prevScreenX = this.screenX;
        this.prevScreenY = this.screenY;
      }
      if(e.button === 2) {
        this.rotating = true;
      }
    });
    window.addEventListener('screenup', () => {
      this.holdingPaper = false;
      this.rotating = false;
    });
  }
}

const papers = Array.from(document.querySelectorAll('.paper'));

papers.forEach(paper => {
  const p = new Paper();
  p.init(paper);
});
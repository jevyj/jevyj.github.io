// Keep the outer fit independent of the device pixel ratio. The browser
// inverts this same transform for touch input, including after rotation.
export const FRAME = Object.freeze({w:880,h:432,density:3})
export const BATTLE = Object.freeze({w:832,h:384,density:2.25})
export function fitStage(w,h,frame=FRAME){
 const turn=h>w
 const scale=Math.min((turn?h:w)/frame.w,(turn?w:h)/frame.h)
 const width=(turn?frame.h:frame.w)*scale,height=(turn?frame.w:frame.h)*scale
 return {turn,scale,width,height,x:(w-width)/2,y:(h-height)/2}
}
// The stage's box on the screen rounded in to whole screen pixels. A layer of the game that reaches past its edge (the title's
// land, a map's) otherwise shows in the row or column the frame only part covers, where the game's own overlays (a shade, a
// window's backdrop) cover only part (Jevan 2026-12-18 15:10: "at the very top their is a sliver of moving background"). The
// page clips to this box; the game is placed as ever.
export function snapBox(left,top,width,height,dpr=1){
 const e=1e-3
 return {left:Math.ceil(left*dpr-e)/dpr,top:Math.ceil(top*dpr-e)/dpr,
  right:Math.floor((left+width)*dpr+e)/dpr,bottom:Math.floor((top+height)*dpr+e)/dpr}
}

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

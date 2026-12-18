// The disposable Megan fight (seed 1407) deals Stab and four connected swords.
// All coordinates are relative to the battle document, inside its scaled frame.
export async function fight({launch, measure, wait, tap, delay, note, dispatch}) {
  const doc = await launch('menus')
  const win = doc.defaultView, find = selector => doc.querySelector(selector)
  function draws() {
    const a = win.__kdGstage?.()?.says(), b = win.__kdBoardGPU?.says()
    return [a?.on ? a.draws : null, b?.on ? b.draws : null]
  }
  await delay(600)
  const before = draws()
  await measure('Paused', () => delay(1100))
  const delta = draws().map((n,i) => n == null || before[i] == null ? 'n/a' : n-before[i])
  note('Paused draws · stage '+delta[0]+' / board '+delta[1])
  tap(await wait(() => find('#modal button.resume')))
  const app = win.__KD__, combat = app.run.combat
  const ready = () => find('#modal').hidden && !app.fightPlaying()
  const grid = await wait(() => ready() && find('#fc .board .cells'))
  const pointer = (el, type, x = .5, y = .5) => {
    const r = el.getBoundingClientRect()
    dispatch(() => el.dispatchEvent(new win.PointerEvent('pointer' + type, {
      bubbles:true, cancelable:true, pointerId:7, isPrimary:true, pointerType:'touch',
      buttons:type === 'up' ? 0 : 1, clientX:r.left+x*r.width, clientY:r.top+y*r.height
    })))
  }
  async function settle(changed) {
    await wait(changed, 15000)
    await delay(300)
    await wait(ready, 20000)
    await delay(200)
  }
  await delay(500)
  await measure('Sword chain', async () => {
    for (const [type,i] of [['down',2],['move',10],['move',11],['move',12],['up',12]]) {
      pointer(grid,type,(i%7+.5)/7,(Math.floor(i/7)+.5)/7)
      await delay(85)
    }
    await settle(() => combat.counters.chains > 0)
  })
  await measure('Play Stab', async () => {
    const {uid} = combat.deck.hand.find(card => card.id === 'dk_basic_stab')
    const card = () => find('#fc .dk-card[data-uid="'+uid+'"]')
    for (let i=0; i<2; i++) {
      const el = await wait(() => card()?.matches(i ? '.sel:not(.locked)' : ':not(.locked)') && card())
      pointer(el,'down')
      await delay(70)
      pointer(el,'up')
      if (!i) await delay(450)
    }
    await settle(() => !combat.deck.hand.some(card => card.uid === uid) && !card())
  })
  await measure('Enemy turn', async () => {
    const turn = combat.turn
    tap(find('#fc .dk-endbtn'))
    await settle(() => app.run.combat?.turn > turn)
  })
}

export async function rewards({launch, measure, wait, tap, delay}) {
  const doc = await launch('spoils')
  const find = selector => doc.querySelector(selector)
  await wait(() => find('.kwv-cover'))
  if (!find('.kwv-cover.pack')) tap(find('.kwv-nav button:not(.gold)'))
  const pack = await wait(() => find('.kwv-cover.pack'))
  await delay(450)
  await measure('Victory pack', async () => {
    tap(pack)
    await wait(() => find('.kwv-slot .kwv-back') && !find('.kwv-dealing'))
    const backs = doc.querySelectorAll('.kwv-slot .kwv-back')
    for (const back of backs) {
      tap(back)
      await delay(350)
    }
    await wait(() => !find('.kwv-slot .kwv-back'))
  })
}

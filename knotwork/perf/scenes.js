const by = (doc, scope, cmd) => doc.querySelector(scope + ' [data-do="' + cmd + '"]')

export async function shop({launch,measure,wait,tap,delay}) {
  const d = await launch('shop')
  const shop = id => by(d,'.curio-shop',id)
  const dialog = id => by(d,'#modal:not([hidden]) .crMenus',id)
  const art = await wait(() => d.querySelector('.curio-art[data-ready=yes]'))
  const gold = () => Number(d.querySelector('.curio-money').textContent.replace(/\D/g, ''))
  await measure('Curio tabs',async () => {
    for (const tab of ['boon','potion','glyph','services','sell','relic']) {
      tap(shop('tab:'+tab))
      await delay(180)
    }
    if (art !== d.querySelector('.curio-art')) throw Error('Lost cached cabinet')
  })
  await measure('Deck',async () => {
    tap(shop('deck'))
    for (const cmd of ['group','reverse','inspect','flip:1','return','close']) {
      await delay(160)
      tap(await wait(() => dialog(cmd)))
    }
  })
  await measure('Buy + forge',async () => {
    const initial = gold()
    tap(shop('buy'))
    await delay(250)
    const after = gold()
    if (!(after < initial)) throw Error('Shop purchase failed')
    tap(shop('tab:services'))
    await delay(170)
    tap(shop('choose:13'))
    await delay(170)
    tap(shop('buy'))
    await wait(() => d.querySelector('.curioForge'))
    const card = 'pick:dk_call_howie+'
    if (!dialog(card) && dialog('page:1')) tap(dialog('page:1'))
    await delay(170)
    tap(dialog(card))
    if (dialog('branch:1')) tap(dialog('branch:1'))
    await delay(200)
    tap(dialog('confirm'))
    await wait(() => !d.querySelector('.curioForge'))
    if (after-gold() !== 100) throw Error('Wrong upgrade cost')
  })
  await measure('Map return',async () => {
    tap(shop('leave'))
    const shell = await wait(() => d.querySelector('.still-playtest')?.shadowRoot)
    const map = await wait(() => Array.from(shell.children).find(el => el.shadowRoot)?.shadowRoot)
    await delay(450)
    const back = map.querySelector('[data-do=overview]')
    if (back) tap(back)
    await wait(() => map.querySelector('.primary[data-do^="place:"]'))
    await delay(420)
    tap(map.querySelector('.primary[data-do^="place:"]'))
    await wait(() => map.querySelector('[data-do=overview]'))
    await delay(400)
  })
}

export async function inventory({launch,measure,tap,delay}) {
  const d = await launch('inventory&loadout=act4')
  const press = id => tap(by(d,'.invOpen',id))
  const original = by(d,'.invOpen','gear:0')
  await measure('Act IV bag',async () => {
    for (const tab of ['items','curses','boons','trinkets']) {
      press('group:'+tab)
      await delay(165)
    }
    if (d.querySelectorAll('.invOpen [data-do^="gear:"]').length !== 20) throw Error('Missing Act IV trinkets')
    if (!original || original !== by(d,'.invOpen','gear:0')) throw Error('Trinket grid rebuilt on tab switch')
    for (const index of [4,9,14,19,0]) {
      press('gear:'+index)
      await delay(130)
      const cell = by(d,'.invOpen','gear:'+index)
      if (cell.getAttribute('aria-pressed') !== 'true') throw Error('Selection did not update')
    }
  })
}

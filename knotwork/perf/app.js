import {shop,inventory} from './scenes.js'
import {fight,rewards} from './fights.js'
import {FRAME,BATTLE,fitStage} from '../frame.js'

const $ = id => document.getElementById(id)
const screen = $('screen'), phase = $('phase'), report = $('report')
const presets = ['748×298','832×384','384×680','1440×900']
const tick = () => new Promise(resolve => requestAnimationFrame(resolve))
const sleep = ms => new Promise(resolve => setTimeout(resolve,ms))
const over50 = samples => samples.filter(n => n > 50).length
const ms = n => n.toFixed(1)
const fmt = (n,len) => String(n).padStart(len)
const stats = (name,samples) => {
  const sorted = [...samples].sort((a,b) => a-b)
  const pct = p => ms(sorted[Math.ceil(p*sorted.length)-1])
  return name.padEnd(12)+fmt(sorted.length,4)+' '+pct(.95).padStart(5)+' '+pct(1).padStart(6)+fmt(over50(sorted),4)+fmt(sorted.filter(n => n>100).length,4)
}
const scenes = {
  shop:'.curio-art[data-ready=yes]',
  'inventory&loadout=act4':'.invOpen',
  menus:'#modal button.resume',
  spoils:'.kwv-cover'
}
async function sweep(choice) {
  const [w,h] = choice === 'device' ? [innerWidth,innerHeight] : choice.split('×').map(Number)
  const frame = document.createElement('iframe')
  frame.title = 'Knotwork Deep test'
  frame.width = w
  frame.height = h
  frame.tabIndex = -1
  frame.allow = 'autoplay'
  frame.style.transform = 'scale('+Math.min(1,innerWidth/w,innerHeight/h)+') translate(-50%,-50%)'
  screen.prepend(frame)
  const sizes = w+'×'+h
  const show = label => phase.textContent = sizes + ' · ' + label
  let interrupted, raf
  function check() {
    if (interrupted) throw Error(interrupted)
  }
  const hidden = () => { if (document.hidden) interrupted = 'Tab hidden. Run again with this tab visible.' }
  const resized = () => {
    if (choice === 'device' && (w !== innerWidth || h !== innerHeight)) interrupted = 'Screen resized. Run again at the new size.'
  }
  const stop = () => { interrupted = 'Stopped' }
  $('stop').onclick = stop
  document.addEventListener('visibilitychange',hidden)
  window.addEventListener('resize',resized)
  const delay = async ms => { await sleep(ms); check() }
  const handlers = []
  function dispatch(action) {
    const time = performance.now()
    action()
    handlers.push(performance.now()-time)
  }
  const tap = el => {
    check()
    if (!el || el.disabled) throw Error('Control unavailable')
    dispatch(() => el.click())
  }
  async function wait(find,timeout=7000) {
    const start = performance.now()
    while (performance.now()-start < timeout) {
      check()
      const el = find()
      if (el) return el
      await tick()
    }
    throw Error('Timed out waiting for the next action')
  }
  const timings = [], costs = [], samples = [], loads = [], notes = []
  async function launch(mode) {
    if (!Object.keys(scenes).includes(mode)) throw Error('Unsupported sample')
    show('Loading '+mode.split('&')[0])
    const start = performance.now()
    frame.contentWindow.location.replace(new URL('../?play='+mode,location.href).href)
    const game = await wait(() => {
      const doc = frame.contentDocument
      if (doc?.location.search !== '?play='+mode) return
      const inner = doc.querySelector('iframe')
      if (inner?.contentDocument?.querySelector(scenes[mode])) return inner
    },45000)
    const d = game.contentDocument
    await d.fonts.ready
    await tick()
    await tick()
    loads.push(mode.split('&')[0]+' '+Math.round(performance.now()-start))
    const target = mode === 'menus' ? BATTLE : FRAME
    const fit = fitStage(w,h,target)
    const r = game.getBoundingClientRect()
    if (d.defaultView.innerWidth !== target.w || d.defaultView.innerHeight !== target.h ||
      Math.abs(fit.width-r.width) > 1 || Math.abs(fit.height-r.height) > 1 ||
      Math.abs(fit.x-r.left) > 1 || Math.abs(fit.y-r.top) > 1) throw Error('Unexpected stage size or rotation')
    await delay(400)
    return d
  }
  async function measure(label,action) {
    show(label)
    const gaps = [], start = handlers.length
    await tick()
    let last = await tick()
    function sample(now) {
      if (now > last) gaps.push(now-last)
      last = now
      raf = requestAnimationFrame(sample)
    }
    raf = requestAnimationFrame(sample)
    try {
      await action()
      await delay(100)
      await tick()
      check()
      if (!gaps.length) throw Error('Frame timing unavailable')
      samples.push(...gaps)
      const actions = handlers.slice(start)
      timings.push(stats(label,gaps))
      if (actions.length) costs.push(label.padEnd(12)+fmt(actions.length,4)+fmt(ms(Math.max(...actions)),7))
    } finally {
      cancelAnimationFrame(raf)
    }
  }
  const ctx = {launch,measure,wait,tap,delay,dispatch,note:n => notes.push(n)}
  try {
    await measure('Idle host', () => delay(1100))
    if (samples.length < 30 || samples.some(gap => gap>300)) notes.push('Low idle sample rate. Frame gaps may include browser throttling.')
    samples.length = 0
    for (const run of [shop,inventory,fight,rewards]) await run(ctx)
    timings.push(stats('All scenes',samples))
  } finally {
    frame.remove()
    document.removeEventListener('visibilitychange',hidden)
    window.removeEventListener('resize',resized)
    $('stop').onclick = null
    report.textContent += ['','',sizes+(h>w?' rotated':''),
      'Scene          N   P95   Peak >50 >100',...timings,...notes,'','Input          N Max ms',...costs,'Load ms · '+loads.join(' / ')].join('\n')
  }
}

async function run() {
  const choices = $('size').value === 'all' ? presets : [$('size').value]
  $('start').disabled = true
  $('results').hidden = $('done').hidden = $('intro').hidden = true
  screen.hidden = false
  $('copy').textContent = 'Copy results'
  report.textContent = 'Knotwork Deep · Crossroads\n'+navigator.userAgent+'\nScreen '+innerWidth+'×'+innerHeight+' @'+devicePixelRatio
  let result = 'Sweep complete'
  try {
    for (const choice of choices) await sweep(choice)
  } catch (e) {
    result = phase.textContent+' · '+e.message
    report.textContent += '\n'+result
  } finally {
    screen.hidden = true
    $('start').disabled = false
    $('start').textContent = 'Run again'
    $('done').textContent = result
    $('done').hidden = $('results').hidden = false
  }
}
$('start').onclick = run
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(report.textContent)
    $('copy').textContent = 'Copied'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(report)
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    $('copy').textContent = 'Selected · copy text'
  }
}
const auto = new URLSearchParams(location.search).get('auto')
if ([...presets,'all','device'].includes(auto)) {
  $('size').value = auto
  run()
}

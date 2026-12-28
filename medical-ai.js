// Made-up examples of department AI: [patient data, model, first-order prediction], then the plan
const departments = {
    Cardiology: {
        models: [['12-lead ECG', 'Heart structure', 'Valve disease likely'], ['Blood test', 'Heart failure', 'Risk raised'], ['Heart monitor', 'Heart rhythm', 'Rhythm normal']],
        plan: ['Confirm with a heart ultrasound', 'Review heart failure medicine', 'Repeat the ECG in 3 months'],
    },
    Oncology: {
        models: [['Biopsy image', 'Tumor type', 'HER2-positive'], ['Gene panel', 'Drug targets', 'One target found'], ['CT scan', 'Spread', 'None seen']],
        plan: ['Consider a targeted antibody', 'Match to open clinical trials', 'Scan again in 3 months'],
    },
    Rheumatology: {
        models: [['Joint biopsy', 'Immune cells', 'Mostly B cells'], ['Blood test', 'Inflammation', 'High'], ['X-ray', 'Joint damage', 'Early signs']],
        plan: ['Consider a drug that targets B cells', 'Check infection risk first', 'Review in 12 weeks'],
    },
    Metabolic: {
        models: [['HbA1c test', 'Blood sugar', 'Prediabetes likely'], ['Liver test', 'Liver fat', 'Raised'], ['Urine test', 'Kidneys', 'Healthy']],
        plan: ['Start a diet and activity plan', 'Check the liver with ultrasound', 'Repeat HbA1c in 3 months'],
    },
}

const compose = document.querySelector('.compose')
const find = (name) => compose.querySelector(`[data-${name}]`)
const still = matchMedia('(prefers-reduced-motion: reduce)').matches

const buttons = Object.keys(departments).map((name) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'pill pill-outline'
    button.textContent = name.toUpperCase()
    button.onclick = () => choose(name)
    return button
})
compose.querySelector('.choices').append(...buttons)

function choose(name, first) {
    const { models, plan } = departments[name]
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', Object.keys(departments)[i] == name))
    models.forEach(([from, model, says], i) => {
        find(`from="${i}"`).textContent = from
        find(`model="${i}"`).textContent = model
        find(`says="${i}"`).textContent = says
    })
    find('name').textContent = `${name} AI`
    find('plan').replaceChildren(...plan.map((step) => Object.assign(document.createElement('li'), { textContent: step })))
    if (first || still) return
    // The prediction travels from left to right again.
    compose.querySelectorAll('.box, .logo-ring').forEach((box, i) => box.animate([{ opacity: 0, transform: 'translateX(-12px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: Math.floor(i / 3) * 350, fill: 'backwards', easing: 'cubic-bezier(0.2, 0, 0, 1)' }))
}
choose('Cardiology', true)

// Lines from every builder to every user untangle into one line each through ONITO.
const market = document.querySelector('.market')
const lines = market.querySelector('.lines')
const users = [...market.querySelectorAll('.users li')]
const draw = (name) => lines.appendChild(document.createElementNS('http://www.w3.org/2000/svg', name))
const pairs = [0, 1, 2, 3].flatMap((from) => [0, 1, 2, 3].map((to) => ({ from, to, path: draw('path') })))
const models = [[1, 0], [3, 1], [0, 2], [2, 3]].map(([from, to]) => ({ from, to, dot: draw('circle') }))
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const ease = (t) => (t = Math.min(Math.max(t, 0), 1), t * t * (3 - 2 * t))
let ends, middle, tall

function measure() {
    const box = lines.getBoundingClientRect()
    ends = ['.builders', '.users'].map((side) => [...market.querySelectorAll(`${side} li svg`)].map((icon) => {
        const { left, top, width, height } = icon.getBoundingClientRect()
        return [left - box.left + width / 2, top - box.top + height / 2]
    }))
    middle = [box.width / 2, box.height / 2]
    tall = box.height > box.width
    models.forEach(({ dot }) => dot.setAttribute('r', tall ? 7 : 10))
}

// Seven points of a curve from a builder to a user: straight when t is 0, through ONITO when t is 1.
function route(from, to, t) {
    const [a, b] = [ends[0][from], ends[1][to]]
    const bend = (p, k) => tall ? [mix(p, middle, k === 1 ? 1 : 0)[0], mix(p, middle, 0.55)[1]] : [mix(p, middle, 0.55)[0], mix(p, middle, k === 1 ? 1 : 0)[1]]
    const through = [a, bend(a, 0), bend(a, 1), middle, bend(b, 1), bend(b, 0), b]
    return through.map((point, i) => mix(mix(a, b, i / 6), point, t))
}

const shape = ([a, ...rest]) => `M${a}C${rest.slice(0, 3)}C${rest.slice(3)}`
const along = (points, t) => {
    const [a, b, c, d] = t < 0.5 ? points : points.slice(3)
    const u = t < 0.5 ? t * 2 : t * 2 - 1
    return mix(mix(mix(a, b, u), mix(b, c, u), u), mix(mix(b, c, u), mix(c, d, u), u), u)
}

function show(time) {
    const t = ease((time - 2600) / 1400) - ease((time - 13400) / 1000)
    market.classList.toggle('joined', time > 2600 && time < 13400)
    pairs.forEach(({ from, to, path }) => path.setAttribute('d', shape(route(from, to, t))))
    models.forEach(({ from, to, dot }, i) => {
        const travelled = (time - 4600 - i * 1300) / 2600
        const moving = travelled > 0 && travelled < 1
        dot.style.display = moving ? '' : 'none'
        if (moving) {
            const [x, y] = along(route(from, to, 1), ease(travelled))
            dot.setAttribute('cx', x)
            dot.setAttribute('cy', y)
        }
        users[to].classList.toggle('served', travelled > 0.9 && time < 13400)
    })
}

let time = still ? 13000 : 0
let last, frame
const play = (now) => {
    time = (time + Math.min(now - (last ?? now), 100)) % 14600
    last = now
    show(time)
    frame = requestAnimationFrame(play)
}
new ResizeObserver(() => {
    measure()
    show(time)
}).observe(market)
if (!still) new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    last = undefined
    if (entry.isIntersecting) frame = requestAnimationFrame(play)
}, { threshold: 0.35 }).observe(market)

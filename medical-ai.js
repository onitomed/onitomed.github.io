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

// Every builder reaching every user, or everyone connecting once through ONITO
const market = document.querySelector('.market')
const states = [['TODAY', '25 separate connections'], ['WITH ONITO', '10 connections through ONITO']].map(([label, count], joined) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'pill pill-outline'
    button.textContent = label
    button.onclick = () => {
        clearTimeout(waiting)
        connect(joined)
    }
    return { button, count }
})
let waiting
market.querySelector('.choices').append(...states.map(({ button }) => button))

function connect(joined) {
    market.classList.toggle('joined', !!joined)
    states.forEach(({ button }, i) => button.setAttribute('aria-pressed', i == joined))
    market.querySelector('.count').textContent = states[joined].count
}
connect(still ? 1 : 0)

if (!still) {
    // Models move from each builder, through ONITO, to someone who uses them.
    const curve = (t, a, b, c, d) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d
    const steps = Array.from({ length: 13 }, (_, i) => i / 12)
    ;[3, 0, 4, 1, 2].forEach((to, from) => {
        const [start, end] = [from, to].map((row) => row * 20 + 10)
        const packet = Object.assign(document.createElement('i'), { className: 'packet' })
        market.querySelector('.center-ring').before(packet)
        packet.animate([
            ...steps.map((t) => ({ left: `${curve(t, 0, 25, 30, 50)}%`, top: `${curve(t, start, start, 50, 50)}%` })),
            ...steps.map((t) => ({ left: `${curve(t, 50, 70, 75, 100)}%`, top: `${curve(t, 50, 50, end, end)}%` })),
        ], { duration: 5000, delay: from * -1000, iterations: Infinity })
    })

    new IntersectionObserver(([entry], observer) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        waiting = setTimeout(connect, 2500, 1)
    }, { threshold: 0.6 }).observe(market.querySelector('.web'))
}

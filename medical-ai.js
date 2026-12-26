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

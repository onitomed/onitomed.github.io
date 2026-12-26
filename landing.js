// Drawings appear as they are scrolled to
const seen = new IntersectionObserver((entries) => entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
    target.classList.remove('waiting')
    seen.unobserve(target)
}), { threshold: 0.3 })
document.querySelectorAll('.flow li, .stages li, .chain li').forEach((step) => {
    step.classList.add('waiting')
    seen.observe(step)
})

// Plays again every 7 seconds while it is on screen
const mark = document.querySelector('.mark')
if (mark) {
    let timer
    const play = () => mark.replaceChildren(mark.firstElementChild.cloneNode(true))
    new IntersectionObserver(([entry]) => {
        clearInterval(timer)
        if (!entry.isIntersecting) return
        play()
        timer = setInterval(play, 7000)
    }, { threshold: 0.5 }).observe(mark)
}

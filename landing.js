// Drawings appear as they are scrolled to
const seen = new IntersectionObserver((entries) => entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
    target.classList.remove('waiting')
    seen.unobserve(target)
}), { threshold: 0.3 })
document.querySelectorAll('.flow li').forEach((step) => {
    step.classList.add('waiting')
    seen.observe(step)
})

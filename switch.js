// Keep the reader in the corresponding section when switching languages.
const switcher = document.querySelector('.language')
const sections = [...document.querySelectorAll('main [id]')].filter(el => el.id !== 'name')
const translateLink = () => {
  const current = sections.filter(el => el.getBoundingClientRect().top <= Math.max(130,innerHeight * .28)).pop()
  switcher.hash = scrollY < 80 ? '' : scrollY+innerHeight >= document.documentElement.scrollHeight-2 ? sections.at(-1)?.id || "" : current?.id || ''
}
translateLink()
addEventListener('scroll', translateLink, {passive:true})
switcher.addEventListener('click', translateLink)

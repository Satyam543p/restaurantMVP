// Premium visual micro-interactions utilities

export const spawnCartParticles = (startX, startY) => {
  // Locate target cart button
  const cartBtn = document.querySelector('[aria-label="Open Cart"]')
  if (!cartBtn) return

  const rect = cartBtn.getBoundingClientRect()
  const endX = rect.left + rect.width / 2
  const endY = rect.top + rect.height / 2

  // Create temporary container
  const container = document.createElement('div')
  container.style.position = 'fixed'
  container.style.inset = '0'
  container.style.pointerEvents = 'none'
  container.style.zIndex = '9999'
  document.body.appendChild(container)

  const particleCount = 14
  for (let i = 0; i < particleCount; i++) {
    const el = document.createElement('div')
    
    // Premium gold sparkle styling
    el.className = 'w-1.5 h-1.5 rounded-full absolute bg-accent'
    el.style.left = `${startX}px`
    el.style.top = `${startY}px`
    el.style.boxShadow = '0 0 8px rgba(212, 175, 55, 0.8)'

    container.appendChild(el)

    // Calculate spread velocity vectors
    const angle = (i * 2 * Math.PI) / particleCount
    const velocity = 25 + Math.random() * 45
    const spreadX = Math.cos(angle) * velocity
    const spreadY = Math.sin(angle) * velocity

    // Animate using Web Animations API (offloaded to GPU)
    const anim = el.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${spreadX}px, ${spreadY}px) scale(1.3)`, opacity: 0.9, offset: 0.2 },
      { transform: `translate(${endX - startX}px, ${endY - startY}px) scale(0.2)`, opacity: 0 }
    ], {
      duration: 700 + Math.random() * 200,
      easing: 'cubic-bezier(0.25, 1, 0.50, 1)'
    })

    anim.onfinish = () => el.remove()
  }

  // Self clean up container
  setTimeout(() => {
    container.remove()
  }, 1000)
}

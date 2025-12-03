function downloadResume(){
  const blob = new Blob(["Resume placeholder - replace with your real resume or a link."],{type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'resume.txt'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}
function toggleTheme(){
  const root = document.documentElement;
  if(root.style.getPropertyValue('--bg') === '#0f1724'){
    root.style.setProperty('--bg','#f7fafc');
    root.style.setProperty('--card','#ffffff');
    root.style.setProperty('--accent','#7b61ff');
    root.style.setProperty('--muted','#42505a');
    root.style.setProperty('color','#051024');
  } else {
    root.style.setProperty('--bg','#0f1724');
    root.style.setProperty('--card','#0b1220');
    root.style.setProperty('--accent','#7bd389');
    root.style.setProperty('--muted','#9aa7b2');
    root.style.removeProperty('color');
  }
}
function openContact(){
  window.location.href = 'mailto:you@example.com?subject=Hi%20there';
}
function openProjects(){
  document.getElementById('projects').scrollIntoView({behavior:'smooth'});
}
// Typewriter effect function
function typewriterEffect(elementId, texts, typeSpeed = 100, deleteSpeed = 50, pauseTime = 2000) {
  const element = document.getElementById(elementId);
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
      element.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      element.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
      setTimeout(() => { isDeleting = true; }, pauseTime);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }

    const speed = isDeleting ? deleteSpeed : typeSpeed;
    setTimeout(type, speed);
  }

  type();
}

// Call it on page load
document.addEventListener('DOMContentLoaded', () => {
  typewriterEffect('typewriter', ['A clear, simple interface feels easy to use.', 'Subtle motion and shapes create a pleasant feel.', 'Color guides attention and adds uniqueness.'], 150, 75, 1500);
  
  // Add click-to-expand for gallery images
  const galleryImgs = document.querySelectorAll('.gallery-img');
  galleryImgs.forEach(img => {
    img.addEventListener('click', () => {
      img.classList.toggle('zoomed');
    });
  });
});
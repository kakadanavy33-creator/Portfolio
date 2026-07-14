// ១. មុខងារប្តូរ Theme (Dark/Light) និងរក្សាទុកក្នុង LocalStorage
const themeBtn = document.getElementById('theme-btn');
const currentTheme = localStorage.getItem('theme');

// ពិនិត្យមើលថាតើធ្លាប់បានកំណត់ theme ពីមុនមកឬទេ
if (currentTheme) {
  document.documentElement.setAttribute('data-theme', currentTheme);
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  });
}

// ២. មុខងារផ្ញើសារក្នុងទំព័រ Contact
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('អរគុណសម្រាប់ការផ្ញើសារ! ខ្ញុំនឹងទាក់ទងទៅអ្នកវិញឆាប់ៗនេះ។');
    contactForm.reset();
  });
}
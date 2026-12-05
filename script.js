// Bootstrap handles the mobile menu. Add collapse only when its script is ready,
// so all navigation stays visible if JavaScript is unavailable.
const menuButton = document.querySelector('.navbar-toggler');
const navigation = document.querySelector('#site-navigation');

if (menuButton && navigation && window.bootstrap) {
  navigation.classList.add('collapse');
  menuButton.hidden = false;
  const menu = bootstrap.Collapse.getOrCreateInstance(navigation, { toggle: false });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.classList.contains('show')) {
      menu.hide();
      menuButton.focus();
    }
  });
}

// Keep native details elements, with optional expand/collapse shortcuts.
const entries = document.querySelectorAll('.folklore-entry');
const disclosureTools = document.querySelector('.disclosure-tools');
if (entries.length && disclosureTools) {
  disclosureTools.hidden = false;
  disclosureTools.querySelector('[data-expand-all]').addEventListener('click', () => {
    entries.forEach((entry) => { entry.open = true; });
  });
  disclosureTools.querySelector('[data-collapse-all]').addEventListener('click', () => {
    entries.forEach((entry) => { entry.open = false; });
  });
}

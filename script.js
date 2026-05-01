const App = (() => {
  const STORAGE_KEY_THEME = 'dashboard-theme';
  const STORAGE_KEY_SIDEBAR = 'dashboard-sidebar-collapsed';

  const elements = {
    app: document.getElementById('app'),
    themeToggle: document.getElementById('themeToggle'),
    sidebarToggle: document.getElementById('sidebarToggle'),
    profileBtn: document.querySelector('.header__profile-btn'),
    profileDropdown: document.querySelector('.header__dropdown'),
  };

  const state = {
    theme: 'light',
    sidebarCollapsed: false,
    dropdownOpen: false,
  };

  const ThemeModule = (() => {
    const getStoredTheme = () => {
      const stored = localStorage.getItem(STORAGE_KEY_THEME);
      if (stored) return stored;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    const applyTheme = (theme) => {
      document.documentElement.setAttribute('data-theme', theme);
      state.theme = theme;
    };

    const toggleTheme = () => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      applyTheme(newTheme);
      localStorage.setItem(STORAGE_KEY_THEME, newTheme);
    };

    const init = () => {
      const theme = getStoredTheme();
      applyTheme(theme);

      elements.themeToggle?.addEventListener('click', toggleTheme);
    };

    return { init, getTheme: () => state.theme };
  })();

  const SidebarModule = (() => {
    const getStoredState = () => {
      return localStorage.getItem(STORAGE_KEY_SIDEBAR) === 'true';
    };

    const applyState = (collapsed) => {
      if (collapsed) {
        elements.app?.classList.add('sidebar-collapsed');
      } else {
        elements.app?.classList.remove('sidebar-collapsed');
      }
      state.sidebarCollapsed = collapsed;
    };

    const toggleSidebar = () => {
      const newState = !state.sidebarCollapsed;
      applyState(newState);
      localStorage.setItem(STORAGE_KEY_SIDEBAR, newState);
    };

    const init = () => {
      const collapsed = getStoredState();
      applyState(collapsed);

      elements.sidebarToggle?.addEventListener('click', toggleSidebar);
    };

    return { init, isCollapsed: () => state.sidebarCollapsed };
  })();

  const DropdownModule = (() => {
    const toggle = () => {
      state.dropdownOpen = !state.dropdownOpen;
      elements.profileBtn?.setAttribute('aria-expanded', state.dropdownOpen);
      elements.profileDropdown?.classList.toggle('active', state.dropdownOpen);
    };

    const close = () => {
      state.dropdownOpen = false;
      elements.profileBtn?.setAttribute('aria-expanded', false);
      elements.profileDropdown?.classList.remove('active');
    };

    const handleClickOutside = (event) => {
      if (state.dropdownOpen && 
          !elements.profileBtn?.contains(event.target) && 
          !elements.profileDropdown?.contains(event.target)) {
        close();
      }
    };

    const init = () => {
      elements.profileBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        toggle();
      });

      document.addEventListener('click', handleClickOutside);
    };

    return { init, close };
  })();

  const init = () => {
    ThemeModule.init();
    SidebarModule.init();
    DropdownModule.init();
  };

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
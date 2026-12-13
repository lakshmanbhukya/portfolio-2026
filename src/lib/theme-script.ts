export const THEME_STORAGE_KEY = 'theme'
export const THEME_COLOR_LIGHT = '#ffffff'
export const THEME_COLOR_DARK = '#0a0a0a'
export const THEME_COLORS = {
  light: THEME_COLOR_LIGHT,
  dark: THEME_COLOR_DARK,
  blueprint: '#e0f1fe',
}

export type Theme = keyof typeof THEME_COLORS

export function readTheme(): Theme {
  const theme = document.documentElement.dataset.theme
  return theme === 'dark' || theme === 'blueprint' ? theme : 'light'
}

export function applyTheme(theme: Theme, colors: Record<Theme, string>, animate = false) {
  const root = document.documentElement
  root.dataset.theme = theme
  if (theme === 'blueprint' && animate) {
    root.dataset.drawGuides = 'true'
  } else {
    delete root.dataset.drawGuides
  }
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme === 'dark' ? 'dark' : 'light'
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.content = colors[theme]
  })
}

// Use the same theme application code before first paint and after user selection.
export const THEME_SCRIPT = `(function(){
  var colors=${JSON.stringify(THEME_COLORS)};
  var apply=${applyTheme.toString()};
  function saved(){
    try {
      var theme=localStorage.getItem('${THEME_STORAGE_KEY}');
      if(theme==='workbench'){
        try { localStorage.setItem('${THEME_STORAGE_KEY}','blueprint'); } catch {}
        return 'blueprint';
      }
      return theme;
    } catch {}
  }
  function resolve(){
    var theme=saved();
    if(!Object.hasOwn(colors,theme)){
      theme='light';
    }
    apply(theme,colors,false);
  }
  resolve();
  window.addEventListener('storage',function(event){
    if(event.key==='${THEME_STORAGE_KEY}') resolve();
  });
})()`



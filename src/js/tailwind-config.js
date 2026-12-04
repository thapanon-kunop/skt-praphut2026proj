tailwind.config = {
  theme: {
    extend: {
      colors: {
        paper: '#FBFBFA',
        ivory: '#EFECE6',
        ink: '#1A1A1A',
        muted: '#57534E',
        ochre: {
          DEFAULT: '#C59B27',
          deep: '#A67E19',
          soft: '#F7F1DF'
        },
        emeraldGame: {
          DEFAULT: '#15803D',
          soft: '#E6F4EA'
        },
        crimsonGame: {
          DEFAULT: '#B91C1C',
          soft: '#FDECEC'
        }
      },
      fontFamily: {
        serifThai: ['"Noto Serif Thai"', 'serif'],
        display: ['"Fraunces"', '"Noto Serif Thai"', 'serif'],
        sansThai: ['"Noto Sans Thai"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      }
    }
  }
};

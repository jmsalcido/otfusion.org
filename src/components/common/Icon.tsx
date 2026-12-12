const paths = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  external: 'M5 19 19 5M6 5h13v13',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0ZM14.7 10a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 1 1 5.4 0',
  letter: 'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3ZM3 6l9 7 9-7',
  menu: 'M2 6h20M2 12h20M2 18h20',
  close: 'M5 5l14 14M19 5 5 19',
  down: 'M6 9l6 6 6-6',
  plus: 'M4 12h16M12 4v16',
  chat: 'M4 17a9 9 0 1 1 4 3l-5 1ZM8 10h8M8 14h5',
  clock: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M12 6v6l4 2'
}

export const Icon = ({ name, size = 18 }: { name: keyof typeof paths; size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={paths[name]} />
  </svg>
)

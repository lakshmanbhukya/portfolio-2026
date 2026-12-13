const paths = {
  light: 'M10 2v2m0 12v2M2 10h2m12 0h2M4.3 4.3l1.4 1.4m8.6 8.6 1.4 1.4m0-11.4-1.4 1.4m-8.6 8.6-1.4 1.4M14 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  blueprint: 'M4 3v14m12-14v14M3 5h14M3 15h14M7 10h6m-3-3v6',
  dark: 'M16.6 12.1A7 7 0 0 1 7.9 3.4a7 7 0 1 0 8.7 8.7Z',
  split: 'M3 4h14v12H3zM8 4v12m3-8h3m-3 4h3',
  text: 'M5 3h7l3 3v11H5zM12 3v4h3M8 10h4m-4 3h4',
  grid: 'M3 3h5v5H3zM12 3h5v5h-5zM3 12h5v5H3zM12 12h5v5h-5z',
  list: 'M2 4h16M2 10h16M2 16h16',
  arrow: 'M5 15 15 5M7 5h8v8',
}

export function ControlIcon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill={name === 'grid' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}


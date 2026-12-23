export type Film = {
  title: string
  year: number
  startsAt: number
}

/**
 * Films spliced into public/videos/about-hero.mp4, in playback order.
 * `startsAt` is the second each film begins in that file. Update this list
 * whenever the video is swapped.
 */
export const ABOUT_FILMS: readonly [Film, ...Film[]] = [
  { title: "let's all go to the lobby", year: 1957, startsAt: 0 },
  { title: 'a colour box', year: 1935, startsAt: 41 },
]

export function filmIndexAt(films: readonly Film[], seconds: number): number {
  const started = films.filter((film) => seconds >= film.startsAt).length
  return Math.max(0, started - 1)
}

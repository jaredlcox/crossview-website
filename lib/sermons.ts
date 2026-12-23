export interface Sermon {
  id: string
  title: string
  speaker: string
  date: string
  duration: string
  audioUrl: string
}

export const sermons: Sermon[] = [
  {
    id: "2026-12-20-the-knowledge-of-christmas-ii",
    title: "The Knowledge of Christmas II",
    speaker: "Pastor Matt Bernsdorff",
    date: "December 20, 2026",
    duration: "38:05",
    audioUrl: "/sermons/2026-12-20-the-knowledge-of-christmas-ii.mp3",
  },
  {
    id: "2026-12-13-the-knowledge-of-christmas-i",
    title: "The Knowledge of Christmas I",
    speaker: "Pastor Matt Bernsdorff",
    date: "December 13, 2026",
    duration: "43:48",
    audioUrl: "/sermons/2026-12-13-the-knowledge-of-christmas-i.mp3",
  },
  {
    id: "2026-12-06-a-personal-hanukkah",
    title: "A Personal Hanukkah",
    speaker: "Pastor Matt Bernsdorff",
    date: "December 6, 2026",
    duration: "34:45",
    audioUrl: "/sermons/2026-12-06-a-personal-hanukkah.mp3",
  },
  {
    id: "2026-11-29-the-missing-thanksgiving",
    title: "Missing Thanksgiving",
    speaker: "Pastor Matt Bernsdorff",
    date: "November 29, 2026",
    duration: "34:08",
    audioUrl: "/sermons/2026-11-29-the-missing-thanksgiving.mp3",
  },
  {
    id: "2026-10-11-seven-truths-for-each-day-of-the-week",
    title: "Seven Truths For Each Day of the Week",
    speaker: "Pastor Matt Bernsdorff",
    date: "October 11, 2026",
    duration: "44:22",
    audioUrl: "/sermons/2026-10-11-seven-truths-for-each-day-of-the-week.mp3",
  },
]

export function getSermons() {
  return sermons
}

const randomReasons = [
  [
    'Gotta love a bunch of punks/anarchists who sew and want to spread that joy for free',
    'AliciaTheWitch',
  ],
  [
    'Support of a diverse & inclusive community with a range of levels and experiences in sewing',
    'Steaky',
  ],
  ["There's a shark pattern!", '✨gremlynn✨'],
  [
    "I think it's great because it enabled people to create things they need and can be proud of instead of buy things they take for granted",
    'Ryan',
  ],
  [
    "I got tired of spending time shopping for things that fit poorly. Now I spend that time sewing things that fit nicely. It took a while to get to that point, but that's what the community is for!",
    'Curvalicia',
  ],
  [
    'Patterns designed for your unique body, with a wonderful inclusive community backing it up!',
    'Viola',
  ],
  [
    'I like good fitting result and customizability of the patterns + available bodice blocks are very nice bonus.',
    'DaiCatana',
  ],
  [
    'I like the (small scale) community aspect of it: having people to talk to about projects, cheering each other on when playing around and trying out new things.',
    'Birkenhofer',
  ],
  [
    'I started learning how to create my own patterns using CAD software, but I was frustrated by the lack of parametric methods. I found FreeSewing, and the fact that it is free and open source is extremely important to me.',
    'nejcek74',
  ],
]

export function randomReasonToJoin(current = -1) {
  let candidate = pickRandom()
  while (candidate[2] === current) candidate = pickRandom()

  return candidate
}

const pickRandom = () => {
  const i = Math.floor(Math.random() * randomReasons.length)
  return [...randomReasons[i], i]
}

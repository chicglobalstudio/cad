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

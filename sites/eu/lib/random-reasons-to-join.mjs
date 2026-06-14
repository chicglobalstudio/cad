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

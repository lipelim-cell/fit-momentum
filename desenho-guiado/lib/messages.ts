export const ENCOURAGEMENT_MESSAGES: string[] = [
  "Uau, ficou lindo! 🌟",
  "Parabéns, artista! 🎉",
  "Muito bem feito! 👏",
  "Que desenho incrível! 🎨",
  "Você arrasou! 🚀",
  "Ficou demais! 😍",
  "Continue assim, campeão! 🏆",
  "Adorei suas cores! 🌈",
];

export function randomMessage(): string {
  const index = Math.floor(Math.random() * ENCOURAGEMENT_MESSAGES.length);
  return ENCOURAGEMENT_MESSAGES[index];
}

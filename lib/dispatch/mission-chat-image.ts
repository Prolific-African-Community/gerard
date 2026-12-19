export const missionChatImageLimit = 3 * 1024 * 1024

export function readMissionChatImage(input: unknown) {
  if (typeof input !== 'string' || input.length > Math.ceil(missionChatImageLimit / 3) * 4 + 30) return null
  const match = /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(input)
  if (!match || match[2].length % 4 !== 0) return null
  const bytes = Buffer.from(match[2], 'base64')
  if (bytes.length > missionChatImageLimit || bytes.toString('base64') !== match[2]) return null
  const signatures = {
    png: [137, 80, 78, 71, 13, 10, 26, 10].every((byte, index) => bytes[index] === byte),
    jpeg: [255, 216, 255].every((byte, index) => bytes[index] === byte),
    webp: bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP',
  }
  const kind = match[1] as keyof typeof signatures
  return signatures[kind] ? { bytes, mime: 'image/' + kind } : null
}

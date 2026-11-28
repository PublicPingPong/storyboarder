// Audio belongs to a board and lasts at most until the end of its shot.
// A shot = consecutive boards until the next board marked "New Shot"
// (or the end of the scene). Audio never continues across that cut.

// end of the shot (in msecs on the scene timeline) that contains boards[index]
const getShotEndTime = (scene, index) => {
  const boards = scene.boards
  for (let i = index + 1; i < boards.length; i++) {
    if (boards[i].newShot) return boards[i].time
  }
  const last = boards[boards.length - 1]
  return last.time + (last.duration || scene.defaultBoardTiming || 2000)
}

// how long (msecs) the audio of boards[index] may play, given its natural length
const getAudioPlayableDuration = (scene, index, audioDurationInMsecs) =>
  Math.max(0, Math.min(audioDurationInMsecs, getShotEndTime(scene, index) - scene.boards[index].time))

module.exports = { getShotEndTime, getAudioPlayableDuration }

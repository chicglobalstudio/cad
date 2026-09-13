import moderators from 'prebuild/moderators.json' with { type: 'json' }

export const Moderator = ({ uuid, bare = false }) =>
  moderators[uuid] ? (
    bare ? (
      moderators[uuid]
    ) : (
      <span className="badge badge-success font-bold">{moderators[uuid]}</span>
    )
  ) : bare ? (
    `User ${uuid}`
  ) : (
    <span className="badge badge-warning font-bold">User {uuid}</span>
  )

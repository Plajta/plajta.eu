// A team member card: photo, name, role and a short bio.
export default function TeamMember({ member }) {
  const { name, role, bio, photo } = member;

  return (
    <article className="flex h-full flex-col items-center rounded-2xl border border-purple-500/20 bg-gray-900/50 px-4 pt-8 pb-7 text-center backdrop-blur-md">
      <img
        src={photo}
        alt={`Photo of ${name}`}
        width={400}
        height={400}
        loading="lazy"
        className="h-36 w-36 rounded-lg object-cover"
      />
      <h2 className="mt-7 text-xl font-bold text-white">{name}</h2>
      <p className="mt-1 font-mono text-sm text-purple-300">{role}</p>
      <p className="mt-4 text-base leading-relaxed text-gray-400">{bio}</p>
    </article>
  );
}

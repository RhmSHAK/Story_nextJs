import Link from "next/link";

export default function StoryCard({ user }) {
  return (
    <div className="bg-white shadow-lg space-y-3 rounded-2xl p-5 hover:shadow-xl transition">
      
      <div className="flex gap-4 items-center">
        <img
          src={user.image}
          alt={user.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        
        <div>
          <h2 className="text-lg font-bold">{user.name}</h2>
          <p className="text-sm text-gray-500">{user.designation}</p>
        </div>
      </div>

      {/* <div className="mt-3 text-sm text-gray-600">
        <p><strong>Company:</strong> {user.company}</p>
        <p><strong>Experience:</strong> {user.experience}</p>
      </div> */}

      {/* <div className="mt-3 flex flex-wrap gap-2">
        {user.skills.map((skill, i) => (
          <span
            key={i}
            className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div> */}

      <p className="mt-3 text-sm text-gray-700 whitespace-pre-line">
        {user.story}
      </p>

     <Link href={`/stories/${user.id}`} className="text-blue-500 text-sm hover:underline">
        Read More
      </Link>

    </div>
  );
}
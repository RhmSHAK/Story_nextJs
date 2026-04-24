import Title from '@/components/Title';
import React from 'react';

const page = async ({ params }) => {

    const { id } = await params;
    console.log(id)

    const devStories = [
        {
            "id": 1,
            "name": "Rahim Uddin",
            "designation": "Frontend Developer",
            "company": "TechNova Ltd.",
            "experience": "3 years",
            "skills": ["React", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
            "story": "Rahim started his journey as a self-taught developer during his university days.\nHe spent countless nights learning JavaScript and building small projects.\nOver time, he mastered React and modern UI frameworks.\nHe now works on scalable web applications used by thousands of users.\nRahim loves clean code and pixel-perfect design.\nHis goal is to become a top frontend architect.",
            "image": "https://randomuser.me/api/portraits/men/1.jpg"
        },
        {
            "id": 2,
            "name": "Nusrat Jahan",
            "designation": "Backend Developer",
            "company": "CodeSphere",
            "experience": "4 years",
            "skills": ["Node.js", "Express", "MongoDB", "REST API"],
            "story": "Nusrat began her career focusing on backend technologies.\nShe enjoys designing APIs and working with databases.\nHer strong problem-solving skills help optimize server performance.\nShe has built secure and scalable systems for multiple startups.\nNusrat believes in writing efficient and maintainable code.\nShe aims to specialize in distributed systems in the future.",
            "image": "https://randomuser.me/api/portraits/women/2.jpg"
        },
        {
            "id": 3,
            "name": "Tanvir Hasan",
            "designation": "Full Stack Developer",
            "company": "DevSolutions",
            "experience": "5 years",
            "skills": ["React", "Node.js", "PostgreSQL", "Docker"],
            "story": "Tanvir is a passionate full stack developer with years of experience.\nHe started with frontend but quickly moved into backend development.\nNow he confidently handles both client and server-side tasks.\nHe has contributed to several large-scale applications.\nTanvir enjoys solving complex system design problems.\nHis dream is to build his own tech startup.",
            "image": "https://randomuser.me/api/portraits/men/3.jpg"
        },
        {
            "id": 4,
            "name": "Sadia Rahman",
            "designation": "UI/UX Designer",
            "company": "Creative Minds",
            "experience": "2.5 years",
            "skills": ["Figma", "Adobe XD", "User Research", "Prototyping"],
            "story": "Sadia discovered her passion for design early in her career.\nShe focuses on creating user-friendly and visually appealing interfaces.\nHer work is driven by user research and usability testing.\nShe has designed apps that improved user engagement significantly.\nSadia believes simplicity is the key to great design.\nShe wants to become a leading product designer.",
            "image": "https://randomuser.me/api/portraits/women/4.jpg"
        },
        {
            "id": 5,
            "name": "Mahmudul Karim",
            "designation": "Mobile App Developer",
            "company": "Appify Inc.",
            "experience": "3.5 years",
            "skills": ["React Native", "Flutter", "Firebase", "API Integration"],
            "story": "Mahmudul started developing mobile apps during his early career.\nHe quickly learned cross-platform frameworks like React Native and Flutter.\nHe has built apps used by thousands of daily users.\nHis focus is on performance and smooth user experience.\nMahmudul enjoys integrating APIs and working with real-time data.\nHe plans to launch his own app in the near future.",
            "image": "https://randomuser.me/api/portraits/men/5.jpg"
        }
    ]

    const post = devStories.find(story => story.id === parseInt(id));


    return (
        <div>
            <Title>Story Details Page</Title>
            <div className="bg-white shadow-lg space-y-3 rounded-2xl p-5 hover:shadow-xl transition mt-5">

                <div className="flex gap-4 items-center">
                    <img
                        src={post.image}
                        alt={post.name}
                        className="w-16 h-16 rounded-full object-cover"
                    />

                    <div>
                        <h2 className="text-lg font-bold">{post.name}</h2>
                        <p className="text-sm text-gray-500">{post.designation}</p>
                    </div>
                </div>

                <div className="mt-3 text-sm text-gray-600">
                    <p><strong>Company:</strong> {post.company}</p>
                    <p><strong>Experience:</strong> {post.experience}</p>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                    {post.skills.map((skill, i) => (
                        <span
                            key={i}
                            className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full"
                        >
                            {skill}
                        </span>
                    ))}
                </div>

                <p className="mt-3 text-sm text-gray-700 whitespace-pre-line">
                    {post.story}
                </p>



            </div>
        </div>
    );
};

export default page;
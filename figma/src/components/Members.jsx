
import picture1 from "../assets/Picture1.png";
import picture2 from "../assets/Picture2.png";
import picture3 from "../assets/Picture3.png";
import picture4 from "../assets/Picture4.png";
import picture5 from "../assets/Picture5.png";
import picture6 from "../assets/Picture6.png";

import linkedinIcon from "../assets/Socialicon.png";

const teamMembers = [
  {
    image: picture1,
    name: "John Smith",
    role: "CEO and Founder",
    description:
      "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
  },
  {
    image: picture2,
    name: "Jane Doe",
    role: "Director of Operations",
    description:
      "7+ years of experience in project management and team leadership. Strong organizational and communication skills",
  },
  {
    image: picture3,
    name: "Michael Brown",
    role: "Senior SEO Specialist",
    description:
      "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization",
  },
  {
    image: picture4,
    name: "Emily Johnson",
    role: "PPC Manager",
    description:
      "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis",
  },
  {
    image: picture5,
    name: "Brian Williams",
    role: "Social Media Specialist",
    description:
      "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement",
  },
  {
    image: picture6,
    name: "Sarah Kim",
    role: "Content Creator",
    description:
      "2+ years of experience in writing and editing Skilled in creating compelling, SEO-optimized content for various industries",
  },
];

export default function Members() {
  return (
    <section className="w-full bg-white px-6 py-10 md:px-[100px]">
      <div className="mx-auto flex min-h-[725px] w-full max-w-[1441px] flex-col gap-[40px]">

      

        {/* Members Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group rounded-[30px] border border-[#191A23] bg-white p-7 shadow-[0_5px_0_#191A23] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_9px_0_#191A23]"
            >
              {/* Image and Details */}
              <div className="flex items-end gap-4 border-b border-[#191A23] pb-5">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-28 w-28 shrink-0 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-black">
                    {member.name}
                  </h3>

                  <p className="mt-1 text-sm text-black">
                    {member.role}
                  </p>
                </div>

                {/* LinkedIn Icon */}
                <a
                  href="#"
                  aria-label={`${member.name} LinkedIn profile`}
                  className="self-start transition-transform duration-300 hover:scale-110"
                >
                  <img
                    src={linkedinIcon}
                    alt="LinkedIn"
                    className="h-8 w-8 object-contain"
                  />
                </a>
              </div>

              {/* Description */}
              <p className="mt-5 text-sm leading-relaxed text-black">
                {member.description}
              </p>
            </div>
          ))}
        </div>

        {/* See All Members Button */}
        <div className="flex justify-end">
          <button className="rounded-xl bg-[#191A23] px-10 py-4 text-white transition-all duration-300 hover:bg-[#B9FF66] hover:text-black">
            See all team
          </button>
        </div>

      </div>
    </section>
  );
}

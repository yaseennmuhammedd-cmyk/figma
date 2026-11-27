import amazon from "../assets/amazon.png";
import dribble from "../assets/dribble.png";
import hubspot from "../assets/hubspot.png";
import notion from "../assets/notion.png";
import netflix from "../assets/netflix.png";
import zoom from "../assets/zoom.png";

const logos = [
  { image: amazon, name: "Amazon" },
  { image: dribble, name: "Dribbble" },
  { image: hubspot, name: "HubSpot" },
  { image: notion, name: "Notion" },
  { image: netflix, name: "Netflix" },
  { image: zoom, name: "Zoom" },
];

export default function Logotypes() {
  return (
    <section className="w-full overflow-hidden bg-white py-10">
      <div className="flex w-full overflow-hidden">
        <div className="flex w-max shrink-0 animate-[marquee_20s_linear_infinite] hover:[animation-play-state:]">

          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="flex h-[60px] w-[190px] shrink-0 items-center justify-center px-6"
            >
              <img
                src={logo.image}
                alt={logo.name}
                className="max-h-[40px] max-w-[130px] object-contain grayscale"
              />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
import Image from "next/image";

interface projectSecCard {
  img: string;
  tech: string;
  link: string;
  name: string;
}

const LinkSvg: React.FC = () => {
  const xml: React.ReactNode = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="#27AE60"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );

  return xml;
};

const ProjectSecCard: React.FC<projectSecCard> = ({
  img,
  name,
  link,
  tech,
}) => {
  const xml = (
    <article className="flex-[0_1_calc((100%/3)-1rem)] bg-[#212121] py-8 px-8 text-white hover:flex-[0_1_40%] trnsition-[flex-basis] duration-200">
      <div className="h-40 mb-8">
        <Image
          src={img}
          alt={img}
          width="0"
          height="0"
          sizes="100vw"
          className="w-full block h-full object-cover"
          loading="eager"
        />
      </div>
      <h4 className="text-[1.8rem] font-['DM_Sans'] mb-6">{name}</h4>
      <h3 className="text-[1.6rem] font-['DM_Sans'] mb-4">Tech: {tech}</h3>
      <a
        href={link}
        className="flex gap-2 text-[1.4rem] font-['DM_Sans'] *:underline text-[#27AE60]"
        target="_blank"
      >
        <LinkSvg /> {link}
      </a>
    </article>
  );
  return xml;
};

export default ProjectSecCard;

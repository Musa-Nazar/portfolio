interface aboutCard {
  title: string;
  body: string;
  img?: React.ReactNode;
  link?: string;
}
const AboutCard: React.FC<aboutCard> = ({ title, body, img, link }) => {
  const xml: React.ReactNode = (
    <article className="max-lg:w-[50%]">
      <div className="flex justify-center items-center w-[6.2rem] aspect-square bg-[#212121] mb-[1.8rem] rounded-[50%] mx-auto">
        {img ? (
          img
        ) : (
          <div className="w-[1.2rem] aspect-square rounded-[50%] bg-[#27AE60]" />
        )}
      </div>
      <h4 className="font-['DM_Sans'] font-bold text-[1.8rem] leading-[2.3rem] text-white text-center mb-[0.3rem] max-lg:text-[1.6rem]">
        {title}
      </h4>
      {link ? (
        <a
          href={link}
          className="font-['DM_Sans'] text-[1.8rem] leading-[2.3rem] text-white text-center block max-lg:text-[1.4rem] overflow-scroll hide-scrollbar"
        >
          {body}
        </a>
      ) : (
        <p className="font-['DM_Sans'] text-[1.8rem] leading-[2.3rem] text-white text-center max-lg:text-[1.4rem] overflow-scroll hide-scrollbar">
          {body}
        </p>
      )}
    </article>
  );
  return xml;
};

export default AboutCard;

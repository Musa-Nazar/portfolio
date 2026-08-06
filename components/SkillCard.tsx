interface skillCard {
  body: React.ReactNode;
  img: React.ReactNode;
}

const SkillCard: React.FC<skillCard> = ({ img, body }) => {
  const xml: React.ReactNode = (
    <article className="flex-1 bg-[#212121] py-[3.6rem] px-20 max-lg:px-8 max-lg:py-12">
      {img}
      <div className="mb-[2.967rem] max-lg:mb-6"></div>
      <p className="font-['DM_Sans'] font-medium text-[3.6rem] leading-[4.7rem] text-[#535353] max-lg:text-[2.6rem]">
        {body}
      </p>
    </article>
  );
  return xml;
};

export default SkillCard;

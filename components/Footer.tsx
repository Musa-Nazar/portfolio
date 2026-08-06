const Footer: React.FC = () => {
  const xml: React.ReactNode = (
    <footer className="bg-(--bg-color) pt-24 pb-36 max-lg:pt-8 max-lg:pb-10">
      <p className="font-['DM_Sans'] font-500 text-[1.4rem] leading-[1.8rem] text-[#4F4F4F] text-center">
        &copy;Musa-Nazar {new Date().getFullYear()}
      </p>
    </footer>
  );
  return xml;
};

export default Footer;

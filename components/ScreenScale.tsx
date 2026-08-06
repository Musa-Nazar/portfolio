interface screenScale {
  className?: string;
  children: React.ReactNode;
  type: "nav" | "section" | "div";
}
const ScreenScale: React.FC<screenScale> = ({ children, className, type }) => {
  const xml: React.ReactNode =
    type === "nav" ? (
      <nav className={"w-512 max-w-[90%] mx-auto " + className}>{children}</nav>
    ) : type === "section" ? (
      <section className={"w-512 max-w-[90%] mx-auto " + className}>
        {children}
      </section>
    ) : (
      <div className={"w-512 max-w-[90%] mx-auto " + className}>{children}</div>
    );
  return xml;
};

export default ScreenScale;

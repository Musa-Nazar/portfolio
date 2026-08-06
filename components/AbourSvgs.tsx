const UserSvg: React.FC = () => {
  const xml: React.ReactNode = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="#27AE60"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
  return xml;
};
const EmailSvg: React.FC = () => {
  const xml: React.ReactNode = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="#27AE60"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
  return xml;
};

const InstaSvg: React.FC = () => {
  const xml: React.ReactNode = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="#27AE60"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
  return xml;
};
const PhoneSvg: React.FC = () => {
  const xml: React.ReactNode = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="#27AE60"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
  return xml;
};
const ReactSvg: React.FC = () => {
  const xml: React.ReactNode = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-11.5 -10.23174 23 20.46348"
      width="57"
      height="47"
      fill="none"
      stroke="#27AE60"
      strokeWidth="1.2"
    >
      <circle cx="0" cy="0" r="2.05" fill="#27AE60" />
      <g>
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
  return xml;
};
const ExpressSvg: React.FC = () => {
  const xml: React.ReactNode = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="57"
      height="47"
      fill="#27AE60"
    >
      <path d="M24 10.635c0 3.803-3.173 6.885-7.086 6.885-3.036 0-5.632-1.851-6.603-4.464-.171-.462-.83-.462-1.002 0-.97 2.613-3.567 4.464-6.603 4.464C1.196 17.52 0 16.324 0 14.852c0-1.286.914-2.358 2.164-2.607l8.471-1.695c.571-.114.977-.61.977-1.192 0-.671-.544-1.215-1.215-1.215-1.283 0-2.39.816-2.774 2.016-.098.307-.442.47-.745.358l-1.392-.516c-.287-.106-.431-.419-.327-.706C6.012 6.904 8.28 5.487 10.875 5.487c2.934 0 5.312 2.378 5.312 5.312 0 .582-.406 1.078-.977 1.192l-8.471 1.695c-.328.066-.566.353-.566.687 0 .387.314.701.701.701 1.936 0 3.655-1.121 4.417-2.822.257-.573.916-.856 1.51-.652l1.298.446c.338.116.536.471.439.814C13.8 15.26 15.342 16.02 16.914 16.02c2.81 0 5.086-2.203 5.086-4.912 0-.39-.316-.707-.707-.707h-5.086c-.39 0-.707-.316-.707-.707s.316-.707.707-.707h5.086c1.55 0 2.807 1.257 2.807 2.807z" />
    </svg>
  );
  return xml;
};
const NextSvg: React.FC = () => {
  const xml: React.ReactNode = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="57"
      height="47"
      fill="none"
      stroke="#27AE60"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8 8v8" />
      <path d="M8 8l8 10" />
      <path d="M16 8v5" />
    </svg>
  );
  return xml;
};
export { UserSvg, EmailSvg, InstaSvg, ReactSvg, PhoneSvg, ExpressSvg, NextSvg };

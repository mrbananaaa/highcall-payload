import Link from "next/link";

const NAV_LIST = [
  ["PROFILE", "profile"],
  ["CONTACT", "contact"],
  ["GALLERY", "gallery"],
] as const;

export const Navbar = () => {
  return (
    <nav className="mx-auto flex max-w-6xl items-center justify-between">
      <div>LOGO</div>

      <ul className="text-md hidden cursor-default gap-1.5 font-sans font-bold tracking-tight text-secondary md:flex">
        {NAV_LIST.map(([title, to], i) => {
          return (
            <li key={title}>
              <Link
                // onClick={() => scrollTo(`#${to}`)}
                scroll={false}
                href={`#${to}`}
                className="inline-block cursor-pointer tracking-tight text-primary transition-all hover:text-white"
              >
                {title}
              </Link>

              {i < NAV_LIST.length - 1 && (
                <span className="inline-block pl-2">//</span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

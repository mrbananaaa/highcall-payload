export const NavbarSkeleton = () => {
  return (
    <nav className="mx-auto flex h-20 items-center justify-between md:max-w-3xl lg:max-w-6xl">
      <div className="h-6 w-20 animate-pulse rounded-md bg-gray-300/10" />

      <ul className="m-0 flex animate-pulse list-none items-center justify-end space-x-2 p-0">
        {Array.from({ length: 3 }, (_, index) => index).map((i) => (
          <li key={i} className="h-6 w-20 rounded-md bg-gray-300/10"></li>
        ))}
      </ul>
    </nav>
  );
};

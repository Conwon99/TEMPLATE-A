export const NavbarLogo = () => {
  return (
    <a
      href="/"
      aria-label="home"
      className="relative text-zinc-800 box-border caret-transparent block float-left justify-self-start mr-auto hover:decoration-transparent"
    >
      <img
        src="/logo.webp"
          alt="AR Roofing and Roughcasting Logo"
        className="box-border caret-transparent inline-block h-12 max-w-full w-auto md:h-14 lg:h-16 object-contain origin-left"
      />
    </a>
  );
};

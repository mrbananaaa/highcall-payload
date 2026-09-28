import Image from "next/image";

interface HeaderLogoProps {
  logoType: "text" | "image";
  logoText?: string;
  logoImage?: {
    url: string;
    alt: string;
  };
}

export const HeaderLogo = ({
  logoType,
  logoText,
  logoImage,
}: HeaderLogoProps) => {
  switch (logoType) {
    case "image":
      return logoImage?.url ? (
        <div className="w-28">
          <Image
            src={logoImage.url || ""}
            alt={logoImage.alt || "DJ Higcall Logo"}
            className="h-auto w-full object-contain"
            width={168}
            height={54}
            loading="eager"
          />
        </div>
      ) : null;

    case "text":
    default:
      return (
        <span className="font-display text-xl font-bold tracking-tight text-primary uppercase">
          {logoText || "HIGHCALL"}
        </span>
      );
  }
};

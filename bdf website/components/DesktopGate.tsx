import Image from "next/image";

/**
 * Mirrors the live site: below 1024px the kit asks for a desktop.
 * Shown/hidden purely in CSS (.gate), so there is no hydration flash.
 * To make the site responsive instead, delete this component and the
 * .gate rules in app/ui.css.
 */
export function DesktopGate() {
  return (
    <div className="gate">
      <Image src="/brand/logo-with-slogan.webp" alt="Beirut Duty Free — Between Home and Away"
             width={1024} height={326} />
      <h1>Please access it from<br />a desktop or laptop computer</h1>
      <p>This website is designed for desktop viewing.</p>
    </div>
  );
}

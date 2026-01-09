export function getLocalTimeIndia(): string {
  const date = new Date();
  const options = {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  } as Intl.DateTimeFormatOptions;

  const timeZone = "India/Hyderabad";
  const IndiaTime = date.toLocaleTimeString("en-US", {
    ...options,
    timeZone,
  });

  return IndiaTime;
}

export function emailRedirect(): void {
  const emailAddress = "sriyad@gmail.com";
  const subject = " 👋🏻 I am looking for a Frontend Engineer. Let's talk";

  const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(
    subject
  )}`;

  window.location.href = mailtoUrl;
}

export { default as Hero } from "./Hero";
export { default as Self } from "./Self";
export { default as Skills } from "./Skills";
export { default as Projects } from "./Projects";
export { default as About } from "./About";
export { default as Connect } from "./Connect";
export { default as Footer } from "./Footer";
export { default as Navbar } from "./Navbar";
export { default as Header } from "./Header";
export { default as SectionHeader } from "./Sectionheader";

import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const githubProfileLink = "https://github.com/kaylan44";
export const linkedinProfileLink = "https://www.linkedin.com/in/g-gabriel/";
export const whatsappLink = "https://wa.me/33605036839";

export const SocialLinks: SocialInterface[] = [
  {
    name: "LinkedIn",
    username: "Guillaume Gabriel",
    icon: Icons.linkedin,
    link: "https://www.linkedin.com/in/g-gabriel/",
  },
  {
    name: "GitHub",
    username: "kaylan44",
    icon: Icons.gitHub,
    link: "https://github.com/kaylan44",
  },
  {
    name: "Gmail",
    username: "guillaume.gabriel.it@gmail.com",
    icon: Icons.gmail,
    link: "mailto:guillaume.gabriel.it@gmail.com",
  },
  {
    name: "WhatsApp",
    username: "+33 6 05 03 68 39",
    icon: Icons.whatsapp,
    link: "https://wa.me/33605036839",
  }
];

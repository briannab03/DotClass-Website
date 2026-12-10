export type SupportDelivery = "both" | "in-person" | "remote";

export type SupportTask = {
  name: string;
  delivery: SupportDelivery;
};

export type SupportCategory = {
  title: string;
  tasks: SupportTask[];
};

const supportTask = (
  name: string,
  delivery: SupportDelivery = "both",
): SupportTask => ({ name, delivery });

export const SOFTWARE_SUPPORT_CATEGORIES: SupportCategory[] = [
  {
    title: "Computers & Windows",
    tasks: [
      supportTask("Computer and laptop troubleshooting"),
      supportTask("Windows troubleshooting"),
      supportTask("Operating system updates"),
      supportTask("Software installation"),
      supportTask("Software configuration"),
      supportTask("Application troubleshooting"),
      supportTask("Driver installation and updates"),
      supportTask("Startup and performance optimization"),
      supportTask("Computer storage management"),
      supportTask("Temporary file and unnecessary application cleanup"),
      supportTask("Browser troubleshooting and configuration"),
      supportTask("Windows user account setup"),
      supportTask("Windows profile troubleshooting"),
      supportTask("New computer and laptop setup", "in-person"),
      supportTask("Computer software health checks"),
    ],
  },
  {
    title: "Office & Productivity Software",
    tasks: [
      supportTask("Microsoft Office installation and configuration"),
      supportTask("Microsoft Word support"),
      supportTask("Microsoft Excel support"),
      supportTask("Microsoft PowerPoint support"),
      supportTask("Microsoft Outlook configuration"),
      supportTask("Microsoft 365 troubleshooting"),
      supportTask("Google Workspace assistance"),
      supportTask("PDF software installation and troubleshooting"),
      supportTask("Zoom installation and troubleshooting"),
      supportTask("Google Meet setup and troubleshooting"),
      supportTask("Educational software installation and configuration"),
    ],
  },
  {
    title: "Email, Cloud & Files",
    tasks: [
      supportTask("Email account setup and configuration"),
      supportTask("Email synchronization troubleshooting"),
      supportTask("Cloud storage setup and configuration"),
      supportTask("Cloud backup configuration"),
      supportTask("File organization and management"),
      supportTask("Data transfer between compatible devices", "in-person"),
      supportTask("Data backup assistance"),
    ],
  },
  {
    title: "Smartphones & Tablets",
    tasks: [
      supportTask("Smartphone setup and configuration", "in-person"),
      supportTask("Tablet setup and configuration", "in-person"),
      supportTask("Mobile application installation"),
      supportTask("Mobile application troubleshooting"),
      supportTask("Smartphone software updates"),
      supportTask("Tablet software updates"),
      supportTask("Mobile storage management"),
      supportTask("Account synchronization assistance"),
      supportTask("Phone and tablet email configuration"),
      supportTask("Parental control setup"),
    ],
  },
  {
    title: "Security & Privacy",
    tasks: [
      supportTask("Privacy and security configuration"),
      supportTask("Antivirus installation and configuration"),
      supportTask("Malware scanning and basic cleanup"),
      supportTask("Basic cybersecurity assistance"),
      supportTask("Multi-factor authentication setup"),
      supportTask("Password manager setup"),
      supportTask("Account security assistance"),
    ],
  },
  {
    title: "Wi-Fi & Networking",
    tasks: [
      supportTask("Wi-Fi troubleshooting"),
      supportTask("Internet connectivity troubleshooting"),
      supportTask("Basic network diagnostics"),
      supportTask("DNS configuration assistance"),
      supportTask("Router configuration"),
      supportTask("Home Wi-Fi setup", "in-person"),
    ],
  },
  {
    title: "Printers & Accessories",
    tasks: [
      supportTask("Network printer configuration"),
      supportTask("Shared folder and network drive configuration"),
      supportTask("Printer installation and setup", "in-person"),
      supportTask("Printer driver installation"),
      supportTask("Printer troubleshooting"),
      supportTask("Scanner installation and configuration", "in-person"),
      supportTask("Webcam installation and configuration", "in-person"),
      supportTask("Microphone and speaker configuration", "in-person"),
      supportTask("External monitor setup", "in-person"),
      supportTask("USB peripheral configuration", "in-person"),
    ],
  },
  {
    title: "Video Calls, Learning & Guidance",
    tasks: [
      supportTask("Video conferencing setup"),
      supportTask("Remote technical assistance", "remote"),
      supportTask("General computer and smartphone assistance"),
      supportTask("Digital literacy and basic technology lessons"),
      supportTask("Educational platform assistance for parents and students"),
      supportTask("New device orientation and walkthroughs", "in-person"),
      supportTask("Technology recommendations and purchasing guidance", "remote"),
      supportTask("Basic device maintenance guidance", "remote"),
      supportTask("Software compatibility assessment"),
    ],
  },
];

export const SOFTWARE_SUPPORT_DELIVERY_LABELS: Record<SupportDelivery, string> = {
  both: "Remote + in person",
  "in-person": "In person",
  remote: "Remote",
};

export const SOFTWARE_SUPPORT_AVAILABILITY = {
  remote: "Weekdays, 9:00 a.m.–6:00 p.m. Jamaica time.",
  inPerson: "Weekdays, 11:00 a.m.–6:00 p.m. in Kingston and St. Andrew.",
  appointment:
    "In-person visits are appointment-only. DotClass and the client must agree on a meeting location and time before the appointment is confirmed.",
} as const;

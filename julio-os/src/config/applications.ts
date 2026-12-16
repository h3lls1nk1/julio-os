import {
  Terminal,
  Folder,
  CodeXml,
  Shield,
  UserRound,
  Settings,
  Shell,
  Mail,
  FileText,
  File,
  Image
} from "lucide-react";

import { lazy } from "react";

import type { Application } from "../types/application";

import Welcome from "../apps/welcome/Welcome";
import Explorer from "../apps/explorer/Explorer";
import MarkdownViewer from "../apps/markdown/MarkdownViewer";

const PDFViewer = lazy(() => import("../apps/pdf/PDFViewer"));
const ImageViewer = lazy(() => import("../apps/imageViewer/ImageViewer"));
const Projects = lazy(() => import("../apps/projects/Projects"));
const TerminalApp = lazy(() => import("../apps/terminal/Terminal"));
const About = lazy(() => import("../apps/about/About"));
const Contact = lazy(() => import("../apps/contact/Contact"));
const Cybersecurity = lazy(() => import("../apps/cybersecurity/Cybersecurity"));
const SettingsApp = lazy(() => import("../apps/settings/Settings"));

export const applications: Application[] = [
  {
    id: "welcome",
    name: "Bienvenida",
    icon: Shell,
    component: Welcome,
    defaultSize: {
      width: 760,
      height: 500,
    },
    defaultPosition: {
      x: 100,
      y: 120,
    },
    showInDock: true,
    autoStart: true,
  },
  {
    id: "explorer",
    name: "Explorador de archivos",
    icon: Folder,
    component: Explorer,
    defaultSize: {
      width: 900,
      height: 550,
    },
    showInDock: true,
    autoStart: false,
  },
  {
    id: "terminal",
    name: "Terminal",
    icon: Terminal,
    component: TerminalApp,

    defaultSize: {
      width: 760,
      height: 460,
    },

    showInDock: true,
    autoStart: false,
    allowMultipleInstances: true,
  },
  {
    id: "projects",
    name: "Proyectos",
    icon: CodeXml,
    component: Projects,

    defaultSize: {
      width: 1000,
      height: 720,
    },

    showInDock: true,
    autoStart: false,
  },
  {
    id: "cybersecurity",
    name: "Ciberseguridad",
    icon: Shield,
    component: Cybersecurity,

    defaultSize: {
      width: 1000,
      height: 680,
    },

    showInDock: true,
    autoStart: false,
  },
  {
    id: "about",
    name: "Sobre mí",
    icon: UserRound,
    component: About,

    defaultSize: {
      width: 900,
      height: 600,
    },

    showInDock: true,
    autoStart: false,
  },
  {
    id: "contact",
    name: "Contacto",
    icon: Mail,
    component: Contact,

    defaultSize: {
      width: 920,
      height: 660,
    },

    showInDock: true,
    autoStart: false,
  },
  {
    id: "settings",
    name: "Configuración",
    icon: Settings,
    component: SettingsApp,

    defaultSize: {
      width: 980,
      height: 650,
    },

    showInDock: true,
    autoStart: false,
  },
  {
    id: "markdown-viewer",
    name: "Visor Markdown",
    icon: FileText,
    component: MarkdownViewer,

    defaultSize: {
      width: 850,
      height: 650,
    },

    showInDock: false,
    autoStart: false,
  },
  {
    id: "pdf-viewer",
    name: "Visor PDF",
    icon: File,
    component: PDFViewer,

    defaultSize: {
      width: 820,
      height: 780,
    },

    showInDock: false,
    autoStart: false,
  },
  {
    id: "image-viewer",
    name: "Visor de imágenes",
    icon: Image,
    component: ImageViewer,

    defaultSize: {
      width: 900,
      height: 600,
    },

    showInDock: false,
    autoStart: false,
  },
];

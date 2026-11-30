import React from 'react';
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiTailwindcss,
  SiNextdotjs,
  SiPostman,
  SiGit,
  SiGithub,
  SiVite,
  SiJsonwebtokens,
  SiPostgresql,
  SiServerless,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import { FiCode, FiDatabase, FiServer, FiTerminal, FiLayers } from 'react-icons/fi';

const iconMap = {
  SiReact: SiReact,
  SiNodedotjs: SiNodedotjs,
  SiExpress: SiExpress,
  SiMongodb: SiMongodb,
  SiJavascript: SiJavascript,
  SiHtml5: SiHtml5,
  SiCss: SiCss,
  SiCss3: SiCss,
  SiBootstrap: SiBootstrap,
  SiTailwindcss: SiTailwindcss,
  SiNextdotjs: SiNextdotjs,
  SiPostman: SiPostman,
  SiGit: SiGit,
  SiGithub: SiGithub,
  SiVisualstudiocode: VscCode,
  VscCode: VscCode,
  SiVite: SiVite,
  SiJsonwebtokens: SiJsonwebtokens,
  SiPostgresql: SiPostgresql,
  SiServerless: SiServerless,
};

export const renderSkillIcon = (iconName, size = 22, color = '#2563EB') => {
  if (iconName && iconMap[iconName]) {
    const IconComponent = iconMap[iconName];
    return <IconComponent size={size} color={color} />;
  }
  return <FiCode size={size} color={color} />;
};

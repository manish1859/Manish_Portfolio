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
import { FiCode } from 'react-icons/fi';

const iconMap = {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiCss3: SiCss,
  SiBootstrap,
  SiTailwindcss,
  SiNextdotjs,
  SiPostman,
  SiGit,
  SiGithub,
  SiVisualstudiocode: VscCode,
  VscCode,
  SiVite,
  SiJsonwebtokens,
  SiPostgresql,
  SiServerless,
};

export const renderSkillIcon = (iconName, size = 20, color = '#7C3AED') => {
  if (iconName && iconMap[iconName]) {
    const IconComponent = iconMap[iconName];
    return <IconComponent size={size} color={color} />;
  }
  return <FiCode size={size} color={color} />;
};

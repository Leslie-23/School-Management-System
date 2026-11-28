import styled from 'styled-components';
import { Button } from '@mui/material';

/* The old app had a different colour per screen. Names are kept so every screen still works,
   but they now map onto three roles: primary (ink), positive (green) and destructive (red). */
const base = `
  && {
    border-radius: 999px;
    min-height: 40px;
    padding-inline: 20px;
    font-weight: 500;
    text-transform: none;
    letter-spacing: -0.01em;
    box-shadow: none;
    border: 1px solid transparent;
    transition: background-color .2s, border-color .2s, transform .15s;
    &:active { transform: scale(0.98); }
    &:hover { box-shadow: none; }
    &.Mui-disabled { background-color: #e4e4e1; color: #9a9ba0; }
  }
`;
const primary = `${base} && { background-color: #111112; color: #fff; &:hover { background-color: #2b2b2f; } }`;
const positive = `${base} && { background-color: #1b7a4b; color: #fff; &:hover { background-color: #166640; } }`;
const danger = `${base} && { background-color: #fff; color: #b42318; border-color: #f0c9c5; &:hover { background-color: #fdf1f0; border-color: #b42318; } }`;
const dangerSolid = `${base} && { background-color: #b42318; color: #fff; &:hover { background-color: #912018; } }`;

export const RedButton = styled(Button)`${danger}`;
export const DarkRedButton = styled(Button)`${dangerSolid}`;
export const BlackButton = styled(Button)`${primary}`;
export const BlueButton = styled(Button)`${primary}`;
export const PurpleButton = styled(Button)`${primary}`;
export const IndigoButton = styled(Button)`${primary}`;
export const BrownButton = styled(Button)`${primary}`;
export const LightPurpleButton = styled(Button)`${positive}`;
export const GreenButton = styled(Button)`${positive}`;

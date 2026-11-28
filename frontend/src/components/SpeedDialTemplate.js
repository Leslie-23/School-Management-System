import React from 'react'
import { SpeedDial, SpeedDialAction, styled } from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';

const SpeedDialTemplate = ({ actions }) => {
    return (
        <CustomSpeedDial
            ariaLabel="SpeedDial playground example"
            icon={<TuneIcon />}
            direction="left"
        >
            {actions.map((action) => (
                <SpeedDialAction
                    key={action.name}
                    icon={action.icon}
                    tooltipTitle={action.name}
                    onClick={action.action}
                />
            ))}
        </CustomSpeedDial>
    )
}

export default SpeedDialTemplate

const CustomSpeedDial = styled(SpeedDial)`
  position: fixed !important;
  right: 24px;
  bottom: 24px;
  z-index: 20;
  .MuiSpeedDial-fab {
    background-color: #111112;
    box-shadow: 0 8px 24px rgba(17, 17, 18, 0.25);
    &:hover {
      background-color: #2b2b2f;
    }
  }
`;
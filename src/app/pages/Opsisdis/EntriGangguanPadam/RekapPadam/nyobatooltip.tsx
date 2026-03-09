import React from 'react';
import 'bootstrap/dist/css/bootstrap.css';
// import Tooltip from 'react-bootstrap/Tooltip';
// import Button from 'react-bootstrap/Button';
// import Button from '@app/components/Button/Button';
import JqxButton from 'jqwidgets-scripts/jqwidgets-react-tsx/jqxbuttons';
// import OverlayTrigger from 'react-bootstrap/OverlayTrigger'

export default function App() {
  return (
    <div style={{ display: 'block', width: 700, padding: 30 }}>
      <h4>React-Bootstrap Tooltip Component</h4>
      {/* <OverlayTrigger
        delay={{ hide: 450, show: 300 }}
        overlay={(props:any) => (
          <Tooltip {...props}>
            Hii, I am a simple tooltip information!!!
          </Tooltip>
        )}
        placement="bottom"
      > */}
        {/* <Button variant="warning" 
      tooltip="Hii, I am a simple tooltip information!!!" // Dengan tooltip
      >Tooltip Button</Button> */}
      <JqxButton 
      >Tooltip Button</JqxButton>
      {/* </OverlayTrigger>, */}
    </div>
  );
}

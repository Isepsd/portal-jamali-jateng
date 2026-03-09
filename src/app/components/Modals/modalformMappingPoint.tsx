import React from 'react';
import { Modal } from 'react-bootstrap';

const modalformMappingPoint = ({ modalProps, children }: any) => {
  return (
    <Modal 
      show={modalProps.show} 
      onHide={() => modalProps.setShow(false)} 
      size={modalProps.size} 
      fullscreen
    >
      <Modal.Header closeButton>
        <Modal.Title>{modalProps.title}</Modal.Title>
      </Modal.Header>
      <Modal.Body style={{ maxHeight: '100vh', overflowY: 'auto' }}>
        {children}
      </Modal.Body>
    </Modal>
  );
};

export default modalformMappingPoint;

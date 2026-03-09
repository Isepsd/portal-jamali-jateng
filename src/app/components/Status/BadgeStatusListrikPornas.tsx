import React from 'react';
import { Badge } from 'react-bootstrap';

export default function BadgeStatus({
  status,
  trueStatus = 1,
  trueMsg = 'UP',
  falseMsg = 'NOT DETECTED'
}: any) {

  const isTrue = status == trueStatus;

  return (
    <Badge 
      className="d-flex align-items-center gap-1" 
      bg={isTrue ? 'success-subtle' : undefined} 
      text={isTrue ? 'success' : 'dark'}
      style={{
        fontWeight: '500',
        backgroundColor: isTrue ? undefined : '#EDE7F6', // ungu soft
        color: isTrue ? undefined : '#6A1B9A' // ungu lebih gelap untuk teks
      }}
    >
      <i className={`fa ${isTrue ? 'fa-check-circle' : 'fa-times-circle'}`} />
      {isTrue ? trueMsg : falseMsg}
    </Badge>
  );
}

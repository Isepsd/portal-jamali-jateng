import React from 'react';
import { Badge } from 'react-bootstrap';

export default function BadgeStatus({
  status,
  trueStatus = 1,
  trueMsg = 'YA',
  falseMsg = 'TIDAK'
}: any) {

  const isTrue = status == trueStatus;

  return (
    <Badge 
      className="d-flex align-items-center gap-1" 
      bg={isTrue ? 'success-subtle' : 'danger-subtle'} 
      text={isTrue ? 'success' : 'danger'}
      style={{ fontWeight: '500' }}
    >
      <i className={`fa ${isTrue ? 'fa-check-circle' : 'fa-times-circle'}`} />
      {isTrue ? trueMsg : falseMsg}
    </Badge>
  );
}

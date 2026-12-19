import { Button } from 'antd';
import { useState } from 'react';
import { UserHeadMy } from '@/components';
import ImChatPanel from './cube/ImChatPanel';
import './ImChatFloat.scss';

export default function ImChatFloat() {
  const [show, setShow] = useState(false);

  return (
    <>
      <div id="fa-im-main" className="fa-im-float-main fa-hover fa-box-shadow fa-flex-row-center">
        <div className="fa-p12">
          <UserHeadMy />
        </div>
        <Button type="text" onClick={() => setShow(true)}>
          我的IM
        </Button>
      </div>
      <div style={{ display: show ? 'block' : 'none', position: 'fixed', right: 0, bottom: 0, zIndex: 9999 }}>
        <ImChatPanel onClose={() => setShow(false)} />
      </div>
    </>
  );
}

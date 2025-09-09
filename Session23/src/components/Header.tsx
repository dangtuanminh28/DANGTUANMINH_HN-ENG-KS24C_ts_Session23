import { ContactsOutlined } from '@ant-design/icons';

function Header() {
  return (
    <div>
      <h1 style={{ display: "flex", backgroundColor: '#2e8b57', color: 'white', justifyContent: 'center', padding: '30px', borderRadius: '10px' }}>
        <ContactsOutlined /> Quản lý liên hệ
      </h1>
      
    </div>
  );
}

export default Header;
import { useState } from 'react';
import { Button } from '@material-tailwind/react';
import QRCode from 'qrcode';

const data = {
  name: "John Doe",
  id: "12345",
  department: "Computer Science",
  code: "ABC987XYZ"
};

const jsonString = JSON.stringify(data);

export function Sidebar() {
  const [qrUrl, setQrUrl] = useState('');

  const generateQRCode = () => {
    QRCode.toDataURL(jsonString, function (err, url) {
      if (err) return console.error(err);
      setQrUrl(url);
    });
  };

  return (
    <div className="p-4">
      <Button onClick={generateQRCode} color="blue">
        Generate QR Code
      </Button>

      {qrUrl && (
        <div className="mt-4">
          <img src={qrUrl} alt="Generated QR Code" className="w-48 h-48" />
        </div>
      )}
    </div>
  );
}

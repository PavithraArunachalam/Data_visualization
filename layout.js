
export const metadata = { title: 'Data Visualization Dashboard' };

export default function RootLayout({ children }) {
  return (
    <html>
      <body style={{fontFamily:'Arial, sans-serif', margin:'20px'}}>
        {children}
      </body>
    </html>
  );
}

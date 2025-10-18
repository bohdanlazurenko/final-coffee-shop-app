export default function Home() {
  return (
    <div style={{ 
      fontFamily: 'system-ui',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      padding: '20px'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '600px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>
          🚀 Generated App
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>
          Task: Beautiful modern coffee shop landing page with menu, gallery, and contact form
        </p>
        <p style={{ opacity: 0.8 }}>
          Created automatically by AutonomiX
        </p>
      </div>
    </div>
  );
}
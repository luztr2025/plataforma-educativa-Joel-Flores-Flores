import React from 'react';
import { videos } from '../data/videos';

const Videos: React.FC = () => {
  console.log("Componente Videos cargado");
  return (
    <div style={{ padding: '20px' }}>
      <h2>Videos Educativos</h2>
      <p>Aquí encontrarás contenido en video organizado por temas de desarrollo web.</p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
          marginTop: '20px',
        }}
      >
        {videos.map((video) => (
          <div
            key={video.id}
            style={{
              border: '1px solid #ccc',
              borderRadius: '10px',
              padding: '15px',
              backgroundColor: '#f9f9f9',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }}
          >
            <h3>{video.title}</h3>
            <p>
              <strong>Categoría:</strong> {video.category}
            </p>
            <iframe
              width="100%"
              height="200"
              src={video.url}
              title={video.title}
              frameBorder="0"
              allowFullScreen
            ></iframe>
            <p style={{ marginTop: '10px' }}>{video.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Videos;

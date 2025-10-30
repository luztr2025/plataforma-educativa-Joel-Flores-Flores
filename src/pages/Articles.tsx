import React from 'react';
import { articles } from '../data/articles';
import { Link } from 'react-router-dom';

const Articles: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Artículos y Guías Educativas</h2>
      <p>Explora artículos para complementar tu aprendizaje y descarga recursos en PDF.</p>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        marginTop: '20px'
      }}>
        {articles.map(article => (
          <div key={article.id} style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '15px',
            backgroundColor: '#f8f8f8'
          }}>
            <h3>{article.title}</h3>
            <p><strong>Categoría:</strong> {article.category}</p>
            <p>{article.summary}</p>
            {/* enlace para ver detalle o descargar */}
            <Link to={`/articles/${article.id}`}>
              Ver detalle
              </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Articles;

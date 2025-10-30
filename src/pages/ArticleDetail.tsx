import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles, Article } from '../data/articles';
import ArticleDetail from './pages/ArticleDetail';

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const articleId = Number(id);
  const article: Article | undefined = articles.find(a => a.id === articleId);

  if (!article) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Artículo no encontrado</h2>
        <Link to="/articles">Volver a artículos</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>{article.title}</h2>
      <p><strong>Categoría:</strong> {article.category}</p>
      <p>{article.summary}</p>
      <a href={article.pdfUrl} target="_blank" rel="noopener noreferrer">
        Descargar PDF
      </a>
      <br/><br/>
      <Link to="/articles">← Volver a la lista de artículos</Link>
    </div>
  );
};

export default ArticleDetail;

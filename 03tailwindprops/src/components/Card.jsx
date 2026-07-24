function Card({ badge, title, description, image, alt }) {
  return (
    <article className="feature-card">
      <div className="feature-card-media">
        <img src={image} alt={alt} />
      </div>
      <div className="feature-card-body">
        <span className="feature-card-badge">{badge}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default Card;

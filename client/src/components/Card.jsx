
function Card({ image, title, description, date, priority = true }) {
  return (
    <div className="card">
      {image && (
        <img
          className="cardImg"
          src={image}
          alt={title}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding={priority ? "auto" : "async"}
        />
      )}

      <div className="card-content">
        <h2 className="card-title">{title}</h2>
        <p className="card-text">{description}</p>

        {date && (
          <>
            <br />
            <p className="card-text">{date}</p>
          </>
        )}
      </div>
    </div>
  );
}

export default Card;

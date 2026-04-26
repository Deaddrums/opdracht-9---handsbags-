import './Tile.css'

function TileImage ({image, alt}) {
    return (
        <section>
        <img src={image} alt={alt}/>
        </section>
    );
}

function TileNonImage ({label, text}) {
    return (
      <>
      <section>
      <h2>{label}</h2>
      <p>{text}</p>
      </section>
      </>
    );
}

export default function TileReturn({ contains = "text", image, alt, label, text }) {
    return contains === "image"
        ? <TileImage image={image} alt={alt} />
        : <TileNonImage label={label} text={text} />;
}

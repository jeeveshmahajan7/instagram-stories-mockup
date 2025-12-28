import stories from "../data/stories";

const StoriesList = ({ setCurrentIndex }) => {
  const storiesListing = stories.map((item, index) => (
    <div
      onClick={() => setCurrentIndex(index)}
      className="story-item"
      key={item.id}
    >
      <img
        src={`${item.image}`}
        alt={`Story ${item.id}`}
        loading="lazy"
        decoding="async"
      />
    </div>
  ));

  return <div className="stories-row">{storiesListing}</div>;
};

export default StoriesList;

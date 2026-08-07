import toast from "react-hot-toast";
import { FiCopy, FiShare2 } from "react-icons/fi";
import Button from "../Button/Button";
export default function ShareButtons({ url = location.href }) {
  const copy = async () => {
    await navigator.clipboard.writeText(url);
    toast.success("Link copied!");
  };
  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        justifyContent: "center",
        flexWrap: "wrap",
      }}
    >
      <Button variant="secondary" onClick={copy}>
        <FiCopy /> Copy link
      </Button>
      {navigator.share && (
        <Button
          variant="secondary"
          onClick={() =>
            navigator.share({ url, title: "My FriendFizz result" })
          }
        >
          <FiShare2 /> Share
        </Button>
      )}
    </div>
  );
}

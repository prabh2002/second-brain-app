import { DeleteIcon } from "../icons/DeleteIcon";
import { YouTubeIcon } from "../icons/YouTubeIcon";
import { XIcon } from "../icons/XIcon";
import { LinkedInIcon } from "../icons/LinkedInIcon";
import { LinkIcon } from "../icons/LinkIcon";
import axios from "axios";
import { BACKEND_URL } from "../config";

interface CardProps {
  id: string;
  title: string;
  link: string;
  type: "twitter" | "youtube" | "linkedin";
}

const iconMap = {
  twitter: <XIcon />,
  youtube: <YouTubeIcon />,
  linkedin: <LinkedInIcon />,
};

// helper function for linkedin embed
const getLinkedInEmbedUrl = (url: string) => {
  const match = url.match(/(\d{10,})/); // extract long numeric id

  if (match) {
    return `https://www.linkedin.com/embed/feed/update/urn:li:share:${match[0]}`;
  }

  return url;
};

export function Card({ id, title, link, type }: CardProps) {
  async function deleteContent() {
    try {
      await axios.delete(`${BACKEND_URL}/api/v1/content/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      alert("Content deleted successfully");

      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  }

  return (
    <div>
      <div className="p-4 bg-white rounded-md border border-gray-300 w-80 min-h-48 hover:shadow hover:scale-105 active:scale-95 transition-all duration-200">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm">
            <div className="pr-2 text-gray-500">{iconMap[type]}</div>
            {title}
          </div>
          <div className="flex">
            <div className="pr-2 text-gray-500">
              <a href={link} target="_blank">
                <LinkIcon></LinkIcon>
              </a>
            </div>
            <div
              className="text-gray-500 cursor-pointer"
              onClick={deleteContent}
            >
              <DeleteIcon />
            </div>
          </div>
        </div>

        <div className="pt-4">
          {type === "youtube" && (
            <iframe
              className="w-full rounded"
              src={link.replace("watch", "embed").replace("?v=", "/")}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          )}

          {type === "twitter" && (
            <blockquote className="twitter-tweet">
              {" "}
              <a href={link.replace("x.com", "twitter.com")}></a>
            </blockquote>
          )}

          {type === "linkedin" && (
            <iframe
              className="w-full rounded h-[500px] overflow-hidden"
              src={getLinkedInEmbedUrl(link)}
              frameBorder="0"
              title="LinkedIn post"
            />
          )}
        </div>
      </div>
    </div>
  );
}

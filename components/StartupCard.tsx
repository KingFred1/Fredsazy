import { formatDate } from "@/lib/utils";
import { EyeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Post } from "@/sanity/types";
import { Author } from "@/sanity/types";
import { urlFor } from "@/sanity/lib/image";

export type StartupTypeCard = {
  _id: string;
  _createdAt: string;
  slug?: Post["slug"] | null;
  views?: number | null;
  title?: string | null;
  category?: string | null;
  mainImage?: Post["mainImage"] | null;
  description?: string | null;
  author?: {
    _id: string;
    name?: string | null;
    username?: string | null;
    bio?: string | null;
    image?: Author["image"] | null;
  } | null;
};

const StartupCard = ({ post, priority = false }: { post: StartupTypeCard; priority?: boolean }) => {
  const {
    _createdAt,
    views,
    author,
    title,
    category,
    _id,
    mainImage,
    description,
  } = post;



  return (
    <li className="startup-card group">
      <div className="flex-between">
        <p className="startup-card_date">{formatDate(_createdAt)}</p>
        <div className="flex gap-1.5 items-center">
          <EyeIcon className="size-6 text-primary" />
          <span className="text-16-medium">{views}</span>
        </div>
      </div>
      <div className="flex-between mt-3 gap-5">
        <div className="flex-1">
          <div className="flex-between">
          <Link href={`/author/${author?._id}`}>
            <p className="text-16-medium line-clamp-1">{author?.name}</p>
          </Link>
          <Link href={`/?category=${encodeURIComponent(category || "")}`}>
          <p className="text-16-medium">{category}</p>
        </Link>
          </div>
          <Link href={`/blog/${post.slug?.current}`}>
            <h3 className="startup-card_title">{title}</h3>
          </Link>
        </div>
        <Link href={`/author/${author?._id}`}>
          <Image
            src={author?.image ? urlFor(author.image).width(96).height(96).fit("crop").url() : "/logo.png"}
            alt={author?.name || "author avatar"}
            width={48}
            height={48}
            sizes="48px"
            className="rounded-full"
          />
        </Link>
      </div>

      <Link href={`/blog/${post.slug?.current}`}>
        <p className="startup-card_desc">{description}</p>
        <Image
          src={post.mainImage ? urlFor(post.mainImage).width(900).height(500).fit("crop").url() : "/logo.png"}
          alt={post.mainImage?.alt || title || "article image"}
          width={900}
          height={500}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="startup-card_img"
        />
      </Link>

      {/* <div className="flex-between gap-3 mt-5">
        
        <Button className="startup-card_btn" asChild>
          <Link href={`/blog/${post.slug?.current}`}>Read more</Link>
        </Button>
      </div> */}
    </li>
  );
};

export default StartupCard;

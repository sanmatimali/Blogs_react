import React from "react";
import { useLoaderData } from "react-router-dom";
import SideBar from "../Components/SideBar";

const SingleBlog = () => {
  const data = useLoaderData();

  if (!data) {
    return <p className="text-center text-red-500 py-20">Blog not found</p>;
  }

  const { title, image, category, author, pblished_date, reading_time, content } = data;

  return (
    <div>
      {/* 🔹 Hero Section with Fixed Text */}
      <div className="py-28 bg-gradient-to-r from-orange-500 to-orange-300 text-center text-white px-4">
        <h1 className="text-4xl lg:text-5xl font-bold leading-snug max-w-4xl mx-auto">
          Single Page Blog
        </h1>
      </div>

      {/* 🔹 Blog Content Section with Sidebar */}
      <div className="max-w-6xl mx-auto p-6 flex flex-col lg:flex-row gap-8">
        {/* Left Content */}
        <div className="flex-1">
          {/* Blog Image */}
          <img
            src={image}
            alt={title}
            className="w-full rounded-xl shadow-lg mb-6"
          />

          {/* Blog Title */}
          <h2 className="text-3xl font-semibold text-gray-900 mb-4 border-b pb-2">
            {title}
          </h2>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-orange-500 mb-6">
            <span className="bg-indigo-300 text-indigo-900 px-3 py-1 rounded-full">
              {category}
            </span>
            <span>✍️ {author}</span>
            <span>📅 {pblished_date}</span>
            <span>⏱ {reading_time} min read</span>
          </div>

          {/* Blog Content */}
          <div className="space-y-5 text-gray-700 leading-relaxed text-lg">
            <p>{content}</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
              facilisis, nisl at consectetur condimentum, massa orci laoreet
              risus, non luctus nunc arcu eget sapien. Suspendisse potenti.
              Sed blandit purus at augue convallis, et tristique ex rutrum.
            </p>
            <p>
              Curabitur scelerisque, nibh id tempus porttitor, sapien neque
              congue dui, nec posuere sapien elit sed neque. Integer egestas
              venenatis turpis in cursus. Proin viverra, justo vitae aliquet
              euismod, nulla nibh egestas risus, vel fermentum turpis mauris
              nec lacus.
            </p>
            <p>
              Aliquam erat volutpat. Phasellus tincidunt lacus et est interdum,
              a lacinia quam ultricies. Pellentesque suscipit eros sit amet
              ligula vulputate, ut posuere justo pulvinar. Sed malesuada turpis
              nec leo ullamcorper, nec dignissim ligula accumsan.
            </p>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-1/3 flex-shrink-0">
          <SideBar />
        </div>
      </div>
    </div>
  );
};

export default SingleBlog;

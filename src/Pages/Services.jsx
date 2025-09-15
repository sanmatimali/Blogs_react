import React from "react";

const Services = () => {
  return (
    <div className="space-y-20">

      {/* 🔹 Hero Section */}
      <div className="py-40 bg-black text-center text-white px-4">
        <h2 className="text-4xl lg:text-5xl leading-snug font-bold mb-5">
          Our Services
        </h2>
        <p className="text-lg max-w-2xl mx-auto">
          We provide a range of services to help bloggers, readers, and businesses
          grow through high-quality content and digital strategies.
        </p>
      </div>

      {/* 🔹 Content Writing Services */}
      <section className="max-w-5xl mx-auto px-6 space-y-6">
        <h3 className="text-3xl font-semibold text-gray-900 border-b pb-2 mb-4">
          Content Writing
        </h3>
        <p className="text-gray-700 text-lg leading-relaxed">
          Our team produces high-quality, SEO-friendly articles for blogs,
          websites, and social media to engage your audience and boost online presence.
        </p>
      </section>

      {/* 🔹 Blog Management Services */}
      <section className="max-w-5xl mx-auto px-6 space-y-6">
        <h3 className="text-3xl font-semibold text-gray-900 border-b pb-2 mb-4">
          Blog Management
        </h3>
        <p className="text-gray-700 text-lg leading-relaxed">
          From scheduling posts to optimizing content for search engines, we
          handle all aspects of managing a blog so you can focus on growth.
        </p>
      </section>

      {/* 🔹 Digital Marketing Services */}
      <section className="max-w-5xl mx-auto px-6 space-y-6">
        <h3 className="text-3xl font-semibold text-gray-900 border-b pb-2 mb-4">
          Digital Marketing
        </h3>
        <p className="text-gray-700 text-lg leading-relaxed">
          We provide social media strategy, email campaigns, and promotion to
          ensure your content reaches the right audience and increases engagement.
        </p>
      </section>

      {/* 🔹 SEO Optimization Services */}
      <section className="max-w-5xl mx-auto px-6 space-y-6">
        <h3 className="text-3xl font-semibold text-gray-900 border-b pb-2 mb-4">
          SEO Optimization
        </h3>
        <p className="text-gray-700 text-lg leading-relaxed">
          Improve your blog's visibility with our SEO optimization services.
          We research keywords, optimize content structure, and enhance metadata
          for better rankings.
        </p>
      </section>


    </div>
  );
};

export default Services;

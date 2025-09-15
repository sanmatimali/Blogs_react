import React from "react";

const About = () => {
  return (
    <div className="space-y-20">

      {/* 🔹 Hero Section */}
      <div className="py-40 bg-black text-center text-white px-4">
        <h2 className="text-4xl lg:text-5xl leading-snug font-bold mb-5">
          About Us
        </h2>
        <p className="text-lg max-w-2xl mx-auto">
          Learn more about our blog, mission, team, and how we deliver quality content for our readers.
        </p>
      </div>

      {/* 🔹 Our Mission Section */}
      <section className="max-w-5xl mx-auto px-6 space-y-4">
        <h3 className="text-3xl font-semibold text-gray-900 border-b pb-2 mb-4">
          Our Mission
        </h3>
        <p className="text-gray-700 text-lg leading-relaxed">
          Our blog aims to provide high-quality content that educates and
          inspires our readers. From tech innovations to business strategies,
          we share insights to help you stay informed and ahead.
        </p>
        <p className="text-gray-700 text-lg leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
          facilisis, nisl at consectetur condimentum, massa orci laoreet
          risus, non luctus nunc arcu eget sapien.
        </p>
      </section>

      {/* 🔹 Meet the Team Section */}
      <section className="max-w-5xl mx-auto px-6 space-y-6">
        <h3 className="text-3xl font-semibold text-gray-900 border-b pb-2 mb-4">
          Meet the Team
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <h4 className="text-xl font-semibold mb-2">John Doe</h4>
            <p className="text-gray-600 text-sm">Founder & Editor</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <h4 className="text-xl font-semibold mb-2">Jane Smith</h4>
            <p className="text-gray-600 text-sm">Content Writer</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-6 text-center">
            <h4 className="text-xl font-semibold mb-2">Alex Johnson</h4>
            <p className="text-gray-600 text-sm">Tech Analyst</p>
          </div>
        </div>
      </section>

      {/* 🔹 Our Process Section */}
      <section className="max-w-5xl mx-auto px-6 space-y-4">
        <h3 className="text-3xl font-semibold text-gray-900 border-b pb-2 mb-4">
          Our Process
        </h3>
        <p className="text-gray-700 text-lg leading-relaxed">
          Each article is carefully researched, edited, and designed to ensure
          maximum value for our readers. We focus on accuracy, clarity, and
          relevance in every post.
        </p>
        <ul className="list-disc list-inside text-gray-700 text-lg">
          <li>Research trending topics and industry news</li>
          <li>Create well-structured and informative content</li>
          <li>Proofread and optimize for readability</li>
          <li>Publish and share across multiple platforms</li>
        </ul>
      </section>

      {/* 🔹 Stay Connected / CTA */}
      <section className="text-center bg-orange-500 text-white py-16 rounded-xl shadow-lg mx-6">
        <h3 className="text-3xl font-semibold mb-4">Stay Connected</h3>
        <p className="mb-6 text-lg">
          Subscribe to our newsletter or follow us on social media to get the latest updates.
        </p>
        <button className="bg-white text-orange-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
          Subscribe Now
        </button>
      </section>

    </div>
  );
};

export default About;

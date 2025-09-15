import React from "react";

const Contact = () => {
  return (
    <div className="space-y-20">

      {/* 🔹 Hero Section */}
      <div className="py-40 bg-black text-center text-white px-4">
        <h2 className="text-4xl lg:text-5xl leading-snug font-bold mb-5">
          Contact Us
        </h2>
        <p className="text-lg max-w-2xl mx-auto">
          Have questions or want to get in touch? Fill out the form below or reach out through our contact info.
        </p>
      </div>

      {/* 🔹 Contact Info Section */}
      <section className="max-w-5xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">Email</h3>
          <p className="text-gray-700">info@yourblog.com</p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">Phone</h3>
          <p className="text-gray-700">+91 123 456 7890</p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6">
          <h3 className="text-xl font-semibold mb-2">Address</h3>
          <p className="text-gray-700">123 Blog Street, Mumbai, India</p>
        </div>
      </section>

      {/* 🔹 Contact Form Section */}
      <section className="max-w-5xl mx-auto px-6">
        <h3 className="text-3xl font-semibold text-gray-900 border-b pb-2 mb-6 text-center">
          Send Us a Message
        </h3>
        <form className="bg-white shadow-lg rounded-xl p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <input
            type="text"
            placeholder="Subject"
            className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <textarea
            placeholder="Your Message"
            rows="6"
            className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
          ></textarea>
          <button
            type="submit"
            className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition w-full"
          >
            Send Message
          </button>
        </form>
      </section>

    </div>
  );
};

export default Contact;

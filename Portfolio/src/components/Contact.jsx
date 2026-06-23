function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-10 max-w-4xl mx-auto text-center"
    >
      <h2 className="text-4xl font-bold text-cyan-400 mb-10">
        Contact Me
      </h2>

      <input
        type="text"
        placeholder="Your Name"
        className="w-full p-4 rounded-xl bg-slate-900 mb-4"
      />

      <input
        type="email"
        placeholder="Your Email"
        className="w-full p-4 rounded-xl bg-slate-900 mb-4"
      />

      <textarea
        rows="5"
        placeholder="Message"
        className="w-full p-4 rounded-xl bg-slate-900 mb-4"
      />

      <button
            onClick={() => alert("Message Sent Successfully!")}
            className="bg-cyan-500 px-8 py-3 rounded-xl"
            >
            Send Message
        </button>
    </section>
  );
}

export default Contact;
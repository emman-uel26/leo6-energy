"use client";
import { WA } from "@/lib/data";
export default function C() {
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    location.href =
      WA +
      "?text=" +
      encodeURIComponent(
        `Name: ${f.get("name")}\nEmail: ${f.get("email")}\n${f.get("msg")}`,
      );
  };
  return (
    <section className="split">
      <div>
        <h1>Get in touch</h1>
        <h3>Call us</h3>
        <p>
          <a href="tel:+2348035640336">+2348035640336</a>
          <br />
          <a href="tel:+2348080699426">+2348080699426</a>
        </p>
        <h3>Email</h3>
        <p>
          <a href="mailto:info@leo6technologies.com.ng">
            info@leo6technologies.com.ng
          </a>
        </p>
        <h3>Offices</h3>
        <p>
          <b>Head Office:</b> 13 Onikoko Road, Panseke, Abeokuta, Ogun State
          <br />
          <b>Omida:</b> Suite 23, Omida Shopping Mall B, Omida, Abeokuta, Ogun
          State
          <br />
          <b>Ibadan:</b> No. 1, Adedibu House, Opposite UBA Bank, Molete,
          Ibadan, Oyo State
        </p>
        <p className="row">
          <a href={WA}>WhatsApp</a>
          <a href="https://www.instagram.com/Leo6Energy">Instagram</a>
          <a href="https://www.facebook.com/Leo6Technologies">Facebook</a>
          <a href="https://www.twitter.com/Leo6Tech">Twitter</a>
        </p>
      </div>
      <form onSubmit={send}>
        <h2>Send us a message</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" required />
        </label>
        <label>
          Message
          <textarea name="msg" rows="5" />
        </label>
        <button className="btn">Send on WhatsApp</button>
      </form>
    </section>
  );
}

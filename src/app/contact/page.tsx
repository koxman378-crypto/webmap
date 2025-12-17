"use client";
import React, { useRef } from "react";

export default function Contact() {
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="relative w-full h-[30rem]">
        <img src="/contact.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="text-left">
            <h1 className="heading text-3xl font-bold mb-4 text-white py-8">
              Contact Myanmar Alliance Power
            </h1>
          </div>
          <div className="flex justify-center">
            <div
              className="bg-white rounded-lg shadow-md p-4 mr-4 w-1/2 md:w-1/2 xl:w-1/2"
              data-aos="fade-up-left"
              style={{ maxWidth: "360px" }}
            >
              <div className="flex flex-col items-center">
                <img
                  src="https://assets.website-files.com/5e7ff3ec0c4ef4c974fa99e3/5e84ba313e8232516a7da902_chat-alt.svg"
                  alt=""
                  className="w-12 h-12 contact-icon mb-4"
                />
                <h2 className="text-lg font-bold mb-2 text-center">
                  Contact Us
                </h2>
                <p className="text-gray-600 mb-4 text-center">
                  Just want to say hi? Wed love to hear from you. We love our
                  customers and community!{" "}
                </p>
                <a
                  onClick={scrollToForm}
                  href="#contact "
                  className="btn bg-[#eb5757] hover:bg-black text-white font-bold py-2 px-4 rounded"
                >
                  Send Us A Message
                </a>
              </div>
            </div>
            <div
              className="bg-white rounded-lg shadow-md p-4 mr-4 w-1/2 md:w-1/2 xl:w-1/2"
              style={{ maxWidth: "360px" }}
              data-aos="fade-up-right"
            >
              <div className="flex flex-col items-center">
                <img
                  src="https://assets.website-files.com/5e7ff3ec0c4ef4c974fa99e3/5e84ba313e8232516a7da902_chat-alt.svg"
                  alt=""
                  className="w-12 h-12 contact-icon mb-4"
                />
                <h2 className="text-lg font-bold mb-2 text-center">
                  Get Support
                </h2>
                <p className="text-gray-600 mb-4 text-center">
                  Have an issue with an order or with a product you purchased
                  from us? Fill out our support{" "}
                </p>
                <a
                  href="#contact"
                  className="btn bg-[#eb5757] hover:bg-black text-white font-bold py-2 px-4 rounded"
                >
                  Send Us A Message
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12">
        <div className="flex flex-wrap -mx-4">
          <div className="w-full md:w-1/2 xl:w-1/2 p-4">
            <div className="  shadow-md p-4">
              <div className="contact-left">
                <h2 className="text-lg font-bold mb-2">Contact Us</h2>
                <div className="w-full">
                  <div className="w-richtext">
                    <p className="text-sm mb-2">
                      No.5, ROOM(4), 23 WARD, THAN THU MAR STREET,
                      <br />
                      THINGANGYUN TOWNSHIP,
                      <br />
                      YANGON
                    </p>
                    <p className="text-sm mb-2">
                      <strong>General Inquiries:</strong>&nbsp;+959 422233399,
                      +959 266161688, +959 259909900
                      <br />
                      <strong>Email:</strong>
                      &nbsp; map-tech@myanmaralliancepower.com
                      myanmaralliancepower@gmail.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center mb-4 pt-4">
                <iframe
                  width="640"
                  height="380"
                  frameBorder="0"
                  scrolling="no"
                  src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=16.818287,96.197931+(My%20Business%20Name)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                >
                  <a href="https://www.gps.ie/">gps vehicle tracker</a>
                </iframe>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 xl:w-1/2 p-4">
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="contact-right" id="contact-form" ref={formRef}>
                <h2 className="text-lg font-bold mb-2 ">Contact Form</h2>
                <p className="text-sm mb-4">
                  Send us a message and wel get back to you as soon as we can!
                </p>
                <div className="w-form ">
                  <form
                    id="email-form"
                    name="email-form"
                    data-name="Email Form"
                    method="get"
                    data-wf-page-id="5e84fa102a9eae9dcc4627da"
                    data-wf-element-id="fe567e25-f54e-e832-b312-e1ed2dc1cad8"
                  >
                    <label htmlFor="name" className="block text-sm mb-2">
                      Name
                    </label>
                    <input
                      className="input w-input border rounded-lg py-4 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline w-full"
                      maxLength={256}
                      name="name"
                      data-name="Name"
                      placeholder="Enter your name"
                      type="text"
                      id="name"
                    />
                    <label htmlFor="email" className="block text-sm mb-2 py-4">
                      Email Address
                    </label>
                    <input
                      className="input w-input border rounded-lg  px-4 py-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline w-full"
                      maxLength={256}
                      name="email"
                      data-name="Email"
                      placeholder="Enter your email address"
                      type="email"
                      id="email"
                      required
                    />
                    <label
                      htmlFor="Message"
                      className="block text-sm mb-2 py-4"
                    >
                      Message
                    </label>
                    <textarea
                      className="input w-input resize-none appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                      maxLength={5000}
                      name="message"
                      data-name="Message"
                      placeholder="Enter your message"
                      id="message"
                      required
                      style={{ height: "150px" }}
                    ></textarea>
                    <div className="py-4"></div>
                    <input
                      type="submit"
                      defaultValue="Submit"
                      className="btn w-button bg-[#eb5757] hover:bg-black text-white font-bold py-3 px-4 rounded w-1/4 "
                      data-wait="Please wait..."
                    />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

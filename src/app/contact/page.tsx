import { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Liên hệ | BeTrend AI Solution",
  description: "Liên hệ với BeTrend để được tư vấn các giải pháp AI",
};

const ContactPage = () => {
  return (
    <>
      <section className="relative z-10 overflow-hidden pb-16 pt-[120px] dark:bg-gray-dark md:pb-[120px] md:pt-[150px]">
        <div className="container">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4">
              <div className="mx-auto max-w-[800px] text-center">
                <h1 className="mb-5 text-3xl font-bold !leading-tight text-black dark:text-white sm:text-4xl sm:!leading-tight md:text-5xl md:!leading-tight">
                  Liên hệ với chúng tôi / Contact Us
                </h1>
                <p className="mb-12 text-base !leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg md:text-xl">
                  Hãy để lại thông tin, chúng tôi sẽ liên hệ với bạn sớm nhất
                  <br />
                  Leave your information, we will contact you as soon as possible
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap">
            {/* Contact Form */}
            <div className="w-full px-4 lg:w-7/12">
              <div className="mb-12 rounded-md bg-white px-8 py-11 shadow-three dark:bg-gray-dark sm:p-[55px] lg:mb-5">
                <form>
                  <div className="-mx-4 flex flex-wrap">
                    <div className="w-full px-4 md:w-1/2">
                      <div className="mb-8">
                        <label
                          htmlFor="name"
                          className="mb-3 block text-sm font-medium text-dark dark:text-white"
                        >
                          Họ và tên / Full Name
                        </label>
                        <input
                          type="text"
                          placeholder="Nhập họ và tên / Enter your name"
                          className="w-full rounded-md border border-transparent px-6 py-3 text-base text-body-color placeholder-body-color shadow-one outline-none focus:border-primary focus-visible:shadow-none dark:bg-[#242B51] dark:shadow-signUp"
                        />
                      </div>
                    </div>
                    <div className="w-full px-4 md:w-1/2">
                      <div className="mb-8">
                        <label
                          htmlFor="email"
                          className="mb-3 block text-sm font-medium text-dark dark:text-white"
                        >
                          Email / Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="example@domain.com"
                          className="w-full rounded-md border border-transparent px-6 py-3 text-base text-body-color placeholder-body-color shadow-one outline-none focus:border-primary focus-visible:shadow-none dark:bg-[#242B51] dark:shadow-signUp"
                        />
                      </div>
                    </div>
                    <div className="w-full px-4">
                      <div className="mb-8">
                        <label
                          htmlFor="message"
                          className="mb-3 block text-sm font-medium text-dark dark:text-white"
                        >
                          Nội dung / Message
                        </label>
                        <textarea
                          name="message"
                          rows={5}
                          placeholder="Nhập nội dung / Type your message"
                          className="w-full resize-none rounded-md border border-transparent px-6 py-3 text-base text-body-color placeholder-body-color shadow-one outline-none focus:border-primary focus-visible:shadow-none dark:bg-[#242B51] dark:shadow-signUp"
                        ></textarea>
                      </div>
                    </div>
                    <div className="w-full px-4">
                      <button className="rounded-md bg-primary px-9 py-4 text-base font-medium text-white transition duration-300 ease-in-out hover:bg-opacity-80 hover:shadow-signUp">
                        Gửi / Submit
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="w-full px-4 lg:w-5/12">
              <div className="mb-12 rounded-md bg-white px-8 py-11 shadow-three dark:bg-gray-dark sm:p-[55px] lg:mb-5">
                <h2 className="mb-3 text-2xl font-bold text-black dark:text-white sm:text-3xl lg:text-2xl xl:text-3xl">
                  Thông tin liên hệ / Contact Information
                </h2>
                <div className="mb-8 flex w-full max-w-[370px]">
                  <div className="mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded bg-primary/5 text-primary sm:h-[70px] sm:max-w-[70px]">
                    {/* Add location icon SVG */}
                  </div>
                  <div className="w-full">
                    <h4 className="mb-1 text-xl font-bold text-black dark:text-white">
                      Địa chỉ / Address
                    </h4>
                    <p className="text-base text-body-color dark:text-body-color-dark">
                      138/36 Nguyen Xi Street, Ward 26, Binh Thanh District, HCMC
                    </p>
                  </div>
                </div>

                <div className="mb-8 flex w-full max-w-[370px]">
                  <div className="mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded bg-primary/5 text-primary sm:h-[70px] sm:max-w-[70px]">
                    {/* Add phone icon SVG */}
                  </div>
                  <div className="w-full">
                    <h4 className="mb-1 text-xl font-bold text-black dark:text-white">
                      Điện thoại / Phone
                    </h4>
                    <p className="text-base text-body-color dark:text-body-color-dark">
                      0935 036 834
                    </p>
                  </div>
                </div>

                <div className="mb-8 flex w-full max-w-[370px]">
                  <div className="mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded bg-primary/5 text-primary sm:h-[70px] sm:max-w-[70px]">
                    {/* Add email icon SVG */}
                  </div>
                  <div className="w-full">
                    <h4 className="mb-1 text-xl font-bold text-black dark:text-white">
                      Email / Email Address
                    </h4>
                    <p className="text-base text-body-color dark:text-body-color-dark">
                      contact@betrend.com.vn
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Keep the existing Help/Ticket section */}
      <Contact />
    </>
  );
};

export default ContactPage;

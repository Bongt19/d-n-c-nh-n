import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us | BeTrend AI Solution",
  description: "Về BeTrend - Công ty AI hàng đầu tại Việt Nam",
};

const AboutPage = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative z-10 overflow-hidden bg-gradient-to-b from-white to-gray-50 pb-16 pt-[120px] dark:from-gray-dark dark:to-darker md:pb-[120px] md:pt-[150px]">
        <div className="container">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4">
              <div className="mx-auto max-w-[800px] text-center">
                <h1 className="mb-5 text-4xl font-bold !leading-tight text-black dark:text-white sm:text-5xl sm:!leading-tight md:text-6xl md:!leading-tight">
                  Về <span className="text-primary">BeTrend</span>
                </h1>
                <p className="mx-auto mb-12 max-w-[600px] text-lg !leading-relaxed text-body-color dark:text-body-color-dark md:text-xl">
                  Chúng tôi là công ty công nghệ AI hàng đầu tại Việt Nam, chuyên cung cấp các giải pháp thông minh cho doanh nghiệp và thành phố
                </p>
              </div>
            </div>
          </div>

          {/* Vision & Mission Cards */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="group rounded-xl bg-white p-8 shadow-md transition-all hover:shadow-lg dark:bg-gray-800">
              <div className="mb-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <svg className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="none">
                    <path d="M12 16V12L14 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-black group-hover:text-primary dark:text-white">
                Tầm nhìn
              </h3>
              <p className="text-body-color dark:text-body-color-dark">
                Trở thành đơn vị tiên phong trong việc phát triển và ứng dụng AI vào các giải pháp thực tế, 
                góp phần xây dựng các thành phố thông minh tại Việt Nam.
              </p>
            </div>

            <div className="group rounded-xl bg-white p-8 shadow-md transition-all hover:shadow-lg dark:bg-gray-800">
              <div className="mb-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <svg className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="none">
                    <path d="M12 22L3 17V7L12 2L21 7V17L12 22Z" stroke="currentColor" strokeWidth="2"/>
                    <path d="M12 22V11" stroke="currentColor" strokeWidth="2"/>
                    <path d="M17 7L7 7" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-black group-hover:text-primary dark:text-white">
                Sứ mệnh
              </h3>
              <p className="text-body-color dark:text-body-color-dark">
                Cung cấp các giải pháp AI tiên tiến, giúp doanh nghiệp và thành phố tối ưu hóa hoạt động, 
                nâng cao hiệu quả và cải thiện chất lượng cuộc sống.
              </p>
            </div>
          </div>

          {/* Team Section */}
          <div className="mt-24">
            <h2 className="mb-12 text-center text-3xl font-bold text-black dark:text-white">
              Đội ngũ chuyên gia
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {/* Team Cards */}
              <div className="group rounded-xl bg-white p-8 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800">
                <div className="mb-6">
                  <div className="mx-auto h-24 w-24 overflow-hidden rounded-full">
                    <Image
                      src="/images/team/ai-expert.jpg"
                      alt="AI Expert"
                      width={96}
                      height={96}
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="mb-2 text-center text-xl font-bold text-black group-hover:text-primary dark:text-white">
                  Chuyên gia AI
                </h3>
                <p className="text-center text-body-color dark:text-body-color-dark">
                  Đội ngũ kỹ sư AI với nhiều năm kinh nghiệm trong lĩnh vực thị giác máy tính và xử lý ảnh
                </p>
              </div>

              <div className="group rounded-xl bg-white p-8 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800">
                <div className="mb-6">
                  <div className="mx-auto h-24 w-24 overflow-hidden rounded-full">
                    <Image
                      src="/images/team/software-developer.jpg"
                      alt="Software Developer"
                      width={96}
                      height={96}
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="mb-2 text-center text-xl font-bold text-black group-hover:text-primary dark:text-white">
                  Nhà phát triển
                </h3>
                <p className="text-center text-body-color dark:text-body-color-dark">
                  Các lập trình viên giàu kinh nghiệm trong phát triển phần mềm và ứng dụng web
                </p>
              </div>

              <div className="group rounded-xl bg-white p-8 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-gray-800">
                <div className="mb-6">
                  <div className="mx-auto h-24 w-24 overflow-hidden rounded-full">
                    <Image
                      src="/images/team/support-team.jpg"
                      alt="Support Team"
                      width={96}
                      height={96}
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="mb-2 text-center text-xl font-bold text-black group-hover:text-primary dark:text-white">
                  Đội ngũ hỗ trợ
                </h3>
                <p className="text-center text-body-color dark:text-body-color-dark">
                  Luôn sẵn sàng hỗ trợ khách hàng 24/7 với đội ngũ chuyên nghiệp và tận tâm
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Background Decoration */}
        <div className="absolute bottom-0 left-0 right-0 z-[-1]">
          <svg width="1440" height="886" viewBox="0 0 1440 886" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.5" d="M193.307 886L209.154 0L1440 0V886H193.307Z" fill="url(#paint0_linear_111:578)"/>
            <defs>
              <linearGradient id="paint0_linear_111:578" x1="816.654" y1="0" x2="816.654" y2="886" gradientUnits="userSpace"/>
            </defs>
          </svg>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
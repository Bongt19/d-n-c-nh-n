import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Giải pháp Giám sát Giao thông | BeTrend",
  description: "Giải pháp AI giám sát giao thông thông minh từ BeTrend",
};

const TrafficSolutions = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative z-10 overflow-hidden bg-white pb-16 pt-[120px] dark:bg-gray-dark md:pb-[120px] md:pt-[150px]">
        <div className="container">
          <div className="-mx-4 flex flex-wrap items-center">
            <div className="w-full px-4 lg:w-1/2">
              <div className="mb-12 lg:mb-0">
                <h1 className="mb-5 text-3xl font-bold !leading-tight text-black dark:text-white sm:text-4xl sm:!leading-tight md:text-5xl md:!leading-tight">
                  Giải pháp Giám sát
                  <span className="text-primary"> Giao thông Thông minh</span>
                </h1>
                <p className="mb-8 text-base !leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg md:text-xl">
                  Hệ thống AI tiên tiến giúp tối ưu hóa luồng giao thông, phát hiện vi phạm và nâng cao an toàn đường bộ.
                </p>
                <div className="flex flex-col items-start space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
                  <a
                    href="/contact"
                    className="rounded-sm bg-primary px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-primary/80"
                  >
                    Liên hệ ngay
                  </a>
                  <a
                    href="#features"
                    className="inline-block rounded-sm bg-black px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-black/90 dark:bg-white/10 dark:text-white dark:hover:bg-white/5"
                  >
                    Tìm hiểu thêm
                  </a>
                </div>
              </div>
            </div>
            <div className="w-full px-4 lg:w-1/2">
              <div className="relative aspect-[25/24] max-w-[500px] lg:ml-auto">
                <Image
                  src="/images/solutions/traffic-hero.jpg"
                  alt="Giám sát giao thông"
                  fill
                  className="rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gray-1 py-16 dark:bg-gray-dark md:py-20 lg:py-28">
        <div className="container">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[45px]">
              Tính năng nổi bật
            </h2>
            <p className="text-base text-body-color dark:text-body-color-dark sm:text-lg">
              Khám phá các tính năng tiên tiến của hệ thống giám sát giao thông thông minh
            </p>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature Card 1 */}
            <div className="w-full">
              <div className="wow fadeInUp mb-12 rounded-lg bg-white px-8 py-11 shadow-three dark:bg-gray-dark dark:shadow-two" data-wow-delay=".15s">
                <div className="mb-8 flex h-[70px] w-[70px] items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary">
                  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Add your SVG icon here */}
                  </svg>
                </div>
                <h3 className="mb-5 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  Giám sát Đa Camera
                </h3>
                <p className="text-base text-body-color dark:text-body-color-dark">
                  Hệ thống camera AI thông minh giám sát toàn diện các tuyến đường và nút giao thông trọng điểm
                </p>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="w-full">
              <div className="wow fadeInUp mb-12 rounded-lg bg-white px-8 py-11 shadow-three dark:bg-gray-dark dark:shadow-two" data-wow-delay=".2s">
                <div className="mb-8 flex h-[70px] w-[70px] items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary">
                  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Add your SVG icon here */}
                  </svg>
                </div>
                <h3 className="mb-5 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  Phân tích Luồng Giao thông
                </h3>
                <p className="text-base text-body-color dark:text-body-color-dark">
                  Phân tích dữ liệu thời gian thực về mật độ, tốc độ và hành vi của các phương tiện
                </p>
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="w-full">
              <div className="wow fadeInUp mb-12 rounded-lg bg-white px-8 py-11 shadow-three dark:bg-gray-dark dark:shadow-two" data-wow-delay=".25s">
                <div className="mb-8 flex h-[70px] w-[70px] items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary">
                  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Add your SVG icon here */}
                  </svg>
                </div>
                <h3 className="mb-5 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  Cảnh báo Vi phạm
                </h3>
                <p className="text-base text-body-color dark:text-body-color-dark">
                  Tự động phát hiện và cảnh báo các hành vi vi phạm luật giao thông
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-20 lg:py-28">
        <div className="container">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-black dark:text-white sm:text-4xl md:text-[45px]">
              Lợi ích mang lại
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
            <div className="flex items-center">
              <div className="mr-4 flex h-[60px] w-[60px] items-center justify-center rounded-md bg-primary bg-opacity-10">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Add your SVG icon here */}
                </svg>
              </div>
              <div>
                <h3 className="mb-3 text-xl font-bold text-black dark:text-white">Tối ưu hóa luồng giao thông</h3>
                <p className="text-base text-body-color dark:text-body-color-dark">
                  Giảm tình trạng ùn tắc và tối ưu hóa thời gian di chuyển
                </p>
              </div>
            </div>
            {/* Add more benefit items here */}
          </div>
        </div>
      </section>
    </>
  );
};

export default TrafficSolutions;
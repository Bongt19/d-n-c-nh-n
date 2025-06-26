import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "BeTrend AI Solution",
  description: "BeTrend AI Solution - Giải pháp AI hàng đầu",
};

const Solutions = () => {
  return (
    <>
      <section className="relative z-10 overflow-hidden pb-16 pt-[120px] dark:bg-gray-dark md:pb-[120px] md:pt-[150px]">
        <div className="container">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4">
              <div className="mx-auto max-w-[800px] text-center">
                <h1 className="mb-5 text-3xl font-bold !leading-tight text-black dark:text-white sm:text-4xl sm:!leading-tight md:text-5xl md:!leading-tight">
                  Giải pháp AI cho Doanh nghiệp và Thành phố
                </h1>
                <p className="mb-12 text-base !leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg md:text-xl">
                  Khám phá các giải pháp AI tiên tiến của BeTrend cho nhiều lĩnh vực khác nhau
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Traffic Solution Card */}
            <Link 
              href="/solutions/traffic"
              className="group rounded-lg bg-white p-8 shadow-md transition-all hover:shadow-lg dark:bg-gray-800"
            >
              <div className="mb-6">
                <svg className="h-12 w-12 text-primary" /* Add your icon SVG here */></svg>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-black group-hover:text-primary dark:text-white">
                Giám sát Giao thông Thông minh
              </h3>
              <p className="text-body-color dark:text-body-color-dark">
                Giải pháp AI giám sát đa camera, phân tích luồng giao thông và phát hiện vi phạm tự động
              </p>
            </Link>

            {/* Future Solution Card - Security */}
            <div className="rounded-lg bg-white/50 p-8 shadow-sm dark:bg-gray-800/50">
              <div className="mb-6">
                <svg className="h-12 w-12 text-gray-400" /* Add your icon SVG here */></svg>
              </div>
              <h3 className="mb-4 text-2xl font-bold text-gray-400">
                An ninh Thông minh
              </h3>
              <p className="text-gray-400">
                Sắp ra mắt - Giải pháp AI cho hệ thống camera an ninh và kiểm soát truy cập
              </p>
            </div>

            {/* Future Solution Cards can be added here */}
          </div>
        </div>
      </section>
    </>
  );
};

export default Solutions;
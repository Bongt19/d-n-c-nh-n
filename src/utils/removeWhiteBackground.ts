export const removeWhiteBackground = (svgContent: string): string => {
  // Thay thế các thuộc tính fill="white" hoặc fill="#FFFFFF" bằng fill="none"
  let processedSvg = svgContent.replace(/fill="white"/g, 'fill="none"')
    .replace(/fill="#FFFFFF"/g, 'fill="none"')
    .replace(/fill="#fff"/g, 'fill="none"');

  // Thay thế các thuộc tính background-color="white" hoặc background-color="#FFFFFF" bằng background-color="none"
  processedSvg = processedSvg.replace(/background-color="white"/g, 'background-color="none"')
    .replace(/background-color="#FFFFFF"/g, 'background-color="none"')
    .replace(/background-color="#fff"/g, 'background-color="none"');

  // Thêm thuộc tính preserveAspectRatio="xMidYMid meet" để đảm bảo logo hiển thị đúng
  processedSvg = processedSvg.replace(/<svg/g, '<svg preserveAspectRatio="xMidYMid meet"');

  return processedSvg;
}; 
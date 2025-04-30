import os
import re
from pathlib import Path

def remove_white_background(svg_content):
    """
    Xử lý nội dung SVG để loại bỏ background màu trắng
    """
    # Thay thế các thuộc tính fill="white" hoặc fill="#FFFFFF" bằng fill="none"
    processed_svg = re.sub(r'fill="white"', 'fill="none"', svg_content)
    processed_svg = re.sub(r'fill="#FFFFFF"', 'fill="none"', processed_svg)
    processed_svg = re.sub(r'fill="#fff"', 'fill="none"', processed_svg)
    
    # Thay thế các thuộc tính background-color="white" hoặc background-color="#FFFFFF" bằng background-color="none"
    processed_svg = re.sub(r'background-color="white"', 'background-color="none"', processed_svg)
    processed_svg = re.sub(r'background-color="#FFFFFF"', 'background-color="none"', processed_svg)
    processed_svg = re.sub(r'background-color="#fff"', 'background-color="none"', processed_svg)
    
    # Thêm thuộc tính preserveAspectRatio="xMidYMid meet" nếu chưa có
    if 'preserveAspectRatio' not in processed_svg:
        processed_svg = re.sub(r'<svg', '<svg preserveAspectRatio="xMidYMid meet"', processed_svg)
    
    return processed_svg

def process_svg_file(input_path, output_dir):
    """
    Xử lý file SVG và lưu kết quả vào thư mục output
    """
    try:
        # Đọc nội dung file SVG
        with open(input_path, 'r', encoding='utf-8') as file:
            svg_content = file.read()
        
        # Xử lý SVG
        processed_svg = remove_white_background(svg_content)
        
        # Tạo tên file mới
        input_filename = Path(input_path).stem
        output_filename = f"{input_filename}_transparent.svg"
        output_path = os.path.join(output_dir, output_filename)
        
        # Lưu file mới
        with open(output_path, 'w', encoding='utf-8') as file:
            file.write(processed_svg)
        
        print(f"Đã xử lý thành công: {input_path}")
        print(f"File mới được lưu tại: {output_path}")
        
    except Exception as e:
        print(f"Lỗi khi xử lý file {input_path}: {str(e)}")

def main():
    # Đường dẫn cố định
    input_path = r"C:\Users\truon\OneDrive - VLG\Company\logo\logo_full.svg"
    output_dir = os.path.dirname(input_path)  # Lưu file mới cùng thư mục với file gốc
    
    # Kiểm tra file input có tồn tại không
    if not os.path.exists(input_path):
        print(f"Lỗi: File {input_path} không tồn tại")
        return
    
    # Xử lý file
    process_svg_file(input_path, output_dir)

if __name__ == "__main__":
    main() 
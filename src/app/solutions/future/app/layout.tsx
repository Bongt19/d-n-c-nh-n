export default function ChildLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#fff', // hoặc màu khác để che
        zIndex: 9999,            // đảm bảo nằm trên cùng
      }}
    >
      {children}
    </div>
  );
}

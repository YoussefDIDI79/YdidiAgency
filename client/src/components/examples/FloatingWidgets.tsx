import FloatingWidgets from '../FloatingWidgets';

export default function FloatingWidgetsExample() {
  return (
    <div className="h-screen">
      <FloatingWidgets />
      <div className="p-8">
        <p>Scroll down to see the scroll-to-top button appear</p>
        <div className="h-[200vh]"></div>
      </div>
    </div>
  );
}

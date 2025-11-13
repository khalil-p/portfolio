import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function App() {
  const timeline = gsap.timeline({
    repeat: -1,
    repeatDelay: 1,
    yoyo: true,
  });

  useGSAP(() => {
    gsap.to("#blue-box", {
      x: 250,
      repeat: -1,
      yoyo: true,
      rotation: 360,
      duration: 2,
      ease: "elastic",
    });
    gsap.from("#green-box", {
      x: 250,
      repeat: -1,
      yoyo: true,
      rotation: 360,
      duration: 2,
      ease: "power1.inOut",
    });
    gsap.fromTo(
      "#red-box",
      {
        x: 0,
        rotation: 0,
        borderRadius: "0%",
      },
      {
        x: 250,
        repeat: -1,
        rotation: 360,
        yoyo: true,
        duration: 2,
        borderRadius: "100%",
        ease: "bounce.out",
      }
    );

    timeline.to("#yellow-box", {
      x: 250,
      rotation: 360,
      borderRadius: "100%",
      duration: 2,
      ease: "back.inOut",
    });

    timeline.to("#yellow-box", {
      y: 250,
      scale: 2,
      rotation: 360,
      borderRadius: "100%",
      duration: 2,
      ease: "back.inOut",
    });
    timeline.to("#yellow-box", {
      x: 500,
      scale: 1,
      rotation: 360,
      borderRadius: "8px",
      duration: 2,
      ease: "back.inOut",
    });

    gsap.to(".stagger-box", {
      y: 250,
      rotation: 360,
      borderRadius: "100%",
      repeat: -1,
      duration: 2,
      yoyo: true,
      // stagger: 0.5,
      stagger: {
        amount: 1.5,
        grid: [2, 1],
        axis: "y",
        ease: "circ.inOut",
        from: "center",
      },
    });
  }, []);
  return (
    <>
      <div className="mt-20">
        <div id="blue-box" className="w-20 h-20 bg-blue-500 rounded-lg"></div>
      </div>
      <div className="mt-20">
        <div id="green-box" className="w-20 h-20 bg-green-500 rounded-lg"></div>
      </div>
      <div className="mt-20">
        <div id="red-box" className="w-20 h-20 bg-red-500 rounded-lg"></div>
      </div>
      <div className="mt-20">
        <button
          onClick={() => {
            if (timeline.paused()) {
              timeline.play();
            } else {
              timeline.pause();
            }
          }}
          className="bg-gray-400 rounded-lg py-2 px-4 mb-2 cursor-pointer"
        >
          Play/Pause
        </button>
        <div
          id="yellow-box"
          className="w-20 h-20 bg-yellow-500 rounded-lg"
        ></div>

        <div className="mt-20 flex gap-4">
          <div className="w-10 h-20 bg-gray-700 rounded-2xl stagger-box"></div>
          <div className="w-10 h-20 bg-gray-600 rounded-2xl stagger-box"></div>
          <div className="w-10 h-20 bg-gray-500 rounded-2xl stagger-box"></div>
          <div className="w-10 h-20 bg-gray-400 rounded-2xl stagger-box"></div>
          <div className="w-10 h-20 bg-gray-300 rounded-2xl stagger-box"></div>
          <div className="w-10 h-20 bg-gray-200 rounded-2xl stagger-box"></div>
          <div className="w-10 h-20 bg-gray-100 rounded-2xl stagger-box"></div>
        </div>
      </div>
    </>
  );
}

export default App;

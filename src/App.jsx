import Navbar from "./components/Navbar";
import Orb from "./components/Orb";
import TrueFocus from "./components/TrueFocus";
import { dog } from "./constants";
const App = () => {
  return (
    <>
      <main>
        <div style={{ width: "100%", height: "100vh", position: "relative" }}>
          <Navbar />
          <Orb
            hoverIntensity={0.5}
            rotateOnHover={true}
            hue={0}
            forceHoverState={false}
          />
        </div>
        <section className="text-white w-full m-auto mt-28">
          <div className="flex justify-between">
            <div className="flex flex-col justify-between items-center">
              <div className="flex flex-col justify-center pt-24">
                <h1 className="text-[80px] text-[#EDA4FF]">What's New</h1>
                <article className="w-[600px] h-[192px] text-[20px] text-[#6E6E73] font-semilight ">
                  Our new prototype is released with a new set of technology,
                  that has ever been used The update significantly enhances
                  Personas with more realistic facial features, hair, and
                  expressions, while introducing "Spatial Scenes" that use
                  generative AI to create immersive, multi-perspective photo
                  viewing experiences. Gaming gets a boost with PlayStation VR2
                  controller support, and the system now supports 180-degree and
                  360-degree content from popular camera brands like GoPro and
                  Canon.
                </article>
              </div>
              <div>
                <img
                  src="https://images.pexels.com/photos/7562298/pexels-photo-7562298.jpeg"
                  alt=""
                  width={756}
                  height={504}
                />
              </div>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/8728382/pexels-photo-8728382.jpeg"
                alt=""
                width={758}
                height={1137}
              />
            </div>
          </div>
        </section>
        <TrueFocus />
        <div>
          <h1 className="text-white">{dog.name}</h1>
        </div>
      </main>
    </>
  );
};
export default App;

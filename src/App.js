import { useState, useEffect } from "react";
import "./App.css";
import Avatar from "./components/Avatar";
import { PartList } from "./components/PartList";

const total = {
  body: 17,
  eyes: 17,
  hair: 73,
  mouth: 24,
  eyebrows: 15,
  glasses: 17,
  clothing1: 5,
  clothing2: 5,
  clothing3: 9,
};

function App() {
  const [body, setBody] = useState(0);
  const [eyes, setEyes] = useState(2);
  const [eyebrows, setEyebrow] = useState(2);
  const [hair, setHair] = useState(0);
  const [clothing1, setClothing1] = useState(0);
  const [clothing2, setClothing2] = useState(0);
  const [clothing3, setClothing3] = useState(0);
  const [mouth, setMouth] = useState(2);
  const [glasses, setGlasses] = useState(2);

  const [activeCategory, setActiveCategory] = useState("body");

  const randomize = () => {
    setBody(Math.floor(Math.random() * total.body));
    setEyes(Math.floor(Math.random() * total.eyes));
    setEyebrow(Math.floor(Math.random() * total.eyebrows));
    setHair(Math.floor(Math.random() * total.hair));
    setMouth(Math.floor(Math.random() * total.mouth));
    setGlasses(Math.floor(Math.random() * total.glasses));
    setClothing1(Math.floor(Math.random() * total.clothing1));
    setClothing2(Math.floor(Math.random() * total.clothing2));
    setClothing3(Math.floor(Math.random() * total.clothing3));
  };

  useEffect(() => {
    randomize();
  }, []);

  const categories = [
    {
      key: "body",
      title: "Body",
      component: (
        <PartList
          total={total.body}
          path="body"
          set={setBody}
          selected={body}
        />
      ),
    },
    {
      key: "eyes",
      title: "Eyes",
      component: (
        <PartList
          total={total.eyes}
          path="eyes"
          set={setEyes}
          selected={eyes}
        />
      ),
    },
    {
      key: "hair",
      title: "Hair",
      component: (
        <PartList
          total={total.hair}
          path="hair"
          set={setHair}
          selected={hair}
        />
      ),
    },
    {
      key: "mouth",
      title: "Mouth",
      component: (
        <PartList
          total={total.mouth}
          path="mouths"
          set={setMouth}
          selected={mouth}
        />
      ),
    },
    {
      key: "eyebrows",
      title: "Eyebrows",
      component: (
        <PartList
          total={total.eyebrows}
          path="eyebrows"
          set={setEyebrow}
          selected={eyebrows}
        />
      ),
    },
    {
      key: "glasses",
      title: "Glasses",
      component: (
        <PartList
          total={total.glasses}
          path="accessories/glasses"
          set={setGlasses}
          selected={glasses}
        />
      ),
    },
    {
      key: "clothing1",
      title: "Clothing L1",
      component: (
        <PartList
          total={total.clothing1}
          path="clothes/layer_1"
          set={setClothing1}
          selected={clothing1}
        />
      ),
    },
    {
      key: "clothing2",
      title: "Clothing L2",
      component: (
        <PartList
          total={total.clothing2}
          path="clothes/layer_2"
          set={setClothing2}
          selected={clothing2}
        />
      ),
    },
    {
      key: "clothing3",
      title: "Clothing L3",
      component: (
        <PartList
          total={total.clothing3}
          path="clothes/layer_3"
          set={setClothing3}
          selected={clothing3}
          zoom={2}
          top="-15px"
        />
      ),
    },
  ];

  const currentCategory = categories.find(
    (item) => item.key === activeCategory,
  );

  return (
    <div className="App">
      <div className="header">
        <div className="title">Character Customization </div>
        <div className="subtitle">Create your own custom character!</div>
      </div>

      <div className="editor-layout">
        {/* LEFT MENU */}
        <div className="category-panel">
          <div className="panel-title">CUSTOMIZATION</div>

          <select
            className="category-select"
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item.key} value={item.key}>
                {item.title}
              </option>
            ))}
          </select>

          <div className="desktop-categories">
            {categories.map((item) => (
              <button
                key={item.key}
                className={
                  activeCategory === item.key
                    ? "category-btn active"
                    : "category-btn"
                }
                onClick={() => setActiveCategory(item.key)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* ITEM PANEL */}
        <div className="item-panel">
          <h2>{currentCategory?.title}</h2>

          {currentCategory?.component}
        </div>

        {/* PREVIEW */}
        <div className="avatar-group">
          <div>
            <div className="avatar-wrapper">
              <Avatar
                body={body}
                eyes={eyes}
                hair={hair}
                clothing1={clothing1}
                clothing2={clothing2}
                clothing3={clothing3}
                mouth={mouth}
                eyebrow={eyebrows}
                glasses={glasses}
              />
              <div className="text-center">
                <button className="button" onClick={() => randomize()}>
                  Randomize!
                </button>
              </div>
            </div>
          </div>
          <div></div>
        </div>
      </div>
    </div>
  );
}

export default App;

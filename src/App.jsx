import "./App.css";

function SideBox() {
  return <div className="box peach" />;
}

function NameBox({ name }) {
  return <div className="box red-small">{name}</div>;
}

function NameList({ names }) {
  return (
    <div className="red-list">
      {names.map((name, index) => (
        <NameBox key={index} name={name} />
      ))}
    </div>
  );
}

function TopSection({ names }) {
  return (
    <div className="top">
      <div className="top-inner">
        <SideBox />
        <NameList names={names} />
        <SideBox />
      </div>
    </div>
  );
}

function MiddleSection() {
  return (
    <div className="middle">
      <div className="box red-large" />
      <div className="middle-right">
        <div className="box red-medium" />
        <div className="box red-medium" />
      </div>
    </div>
  );
}

function BottomSection({ course, section }) {
  return (
    <div className="bottom">
      <div className="bottom-inner">
        <div className="box purple" />
        <div className="box peach-small">{course}</div>
        <div className="box peach-small">{section}</div>
        <div className="box purple" />
      </div>
    </div>
  );
}

function App() {
  const topNames = ["Sean Kurltey", "Girado"];

  return (
    <div className="app">
      <TopSection names={topNames} />
      <MiddleSection />
      <BottomSection course="C-PEITEL3" section="BSIT-3A" />
    </div>
  );
}

export default App;

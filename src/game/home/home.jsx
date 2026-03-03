import Button, { BUTTON_VARIANT } from "../../engine/ui/button/button";
import "./home.scss";

const Home = () => {
  return (
    <div className="home">
      <div className="home_content">
        <h1>Footy Draft Simulator</h1>
        <Button variant={BUTTON_VARIANT.PRIMARY} to="/team-selection">
          Start Team Selection
        </Button>
      </div>
    </div>
  );
};

export default Home;

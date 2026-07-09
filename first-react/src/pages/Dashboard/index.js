import Button from "../../component/Button";

export const a = 5;

const Dashboard = () => {
  const abc = () => {
    alert("Hey this is button");
  };

  return (
    <div>
      <Button buttonType="secondary" size="small" clickHandler={abc}>
        Dashboard
      </Button>
    </div>
  );
};

export default Dashboard;

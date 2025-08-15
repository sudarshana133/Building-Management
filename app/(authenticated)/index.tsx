import { Redirect } from "expo-router";
const Authenticated = () => {
  return (
    // TODO -> update this route by accessing the async storage
    <Redirect href={"/(authenticated)/manager"} />
  );
};
export default Authenticated;

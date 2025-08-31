import { useParams } from "react-router";
import Header from "../components/Header";
import Content from "../components/Content";

export default function () {
  let params = useParams();
  return (
    <>
      {/* <Sidebar /> */}
      <div className="w-auto grow">
        <Header />
        <Content icaoCode={params?.icaoCode || null} />
      </div>
    </>
  );
}

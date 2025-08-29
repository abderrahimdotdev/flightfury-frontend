import Content from "./Content";
import Header from "./Header";

export default function ContentWrapper(){
    return (
    <div className="w-auto h-93% grow">
    <Header />
    <Content />
    </div>
    );
}
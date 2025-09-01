import { Form, Input } from "antd";
import Header from "../components/Header";

// const formItemLayout = {
//   labelCol: {
//     xs: { span: 24 },
//     sm: { span: 8 },
//   },
//   wrapperCol: {
//     xs: { span: 24 },
//     sm: { span: 16 },
//   },
// };
export default function () {
  const [form] = Form.useForm();
  const onFinish = (values: any) => {
    console.log("Received values of form: ", values);
  };

  return (
    <>
      {/* <Sidebar /> */}
      <div className="w-auto grow">
        <Header />
        <div className="max-w-5/8 mx-auto bg-white shadow-2xl py-18 px-0  rounded-2xl">
          <h1 className="font-semibold text-3xl text-center mb-10">Create</h1>
          
            <Form
            //   {...formItemLayout}
              form={form}
              name="create"
              onFinish={onFinish}
            //   initialValues={{
            //     residence: ["zhejiang", "hangzhou", "xihu"],
            //     prefix: "86",
            //   }}
              //   style={{ maxWidth: 600 }}
            >
                <div className="flex flex-row w-full py-8 px-18 mx-auto">
                <div className="w-1/2 px-8">
              <Form.Item
                name="icaoCode"
                label="International Civil Aviation Organization Code"
                rules={[
                  {
                    type: "email",
                    message: "The input is not valid E-mail!",
                  },
                  {
                    required: true,
                    message: "Please input your E-mail!",
                  },
                ]}
              >
                <Input/>
              </Form.Item>
               <Form.Item
                name="modelFAA"
                label="Model FAA (Federal Aviation Administration)"
                rules={[
                  {
                    type: "email",
                    message: "The input is not valid E-mail!",
                  },
                  {
                    required: true,
                    message: "Please input your E-mail!",
                  },
                ]}
              >
                <Input/>
              </Form.Item>
               <Form.Item
                name="modelBAA"
                label="Model BADA (Base of Aircraft Data)"
                rules={[
                  {
                    type: "email",
                    message: "The input is not valid E-mail!",
                  },
                  {
                    required: true,
                    message: "Please input your E-mail!",
                  },
                ]}
              >
                <Input/>
              </Form.Item>
              </div>
              <div className="w-1/2 px-8">
                <Form.Item
                name="physicalClassEngine"
                label="Physical Class Engine"
                
                rules={[
                  {
                    type: "number",
                  },
                  {
                    required: true,
                    message: "Please input your E-mail!",
                  },
                ]}
              >
                <Input type="number"/>
              </Form.Item>
                <Form.Item
                name="manufacturer"
                label="Manufacturer"
                rules={[
                  {
                    type: "string",
                    message: "The input is not valid E-mail!",
                  },
                  {
                    required: true,
                    message: "Please input your E-mail!",
                  },
                ]}
              >
                <Input/>
              </Form.Item>
                <Form.Item
                name="manufacturer"
                label="Manufacturer"
                rules={[
                  {
                    type: "string",
                    message: "The input is not valid E-mail!",
                  },
                  {
                    required: true,
                    message: "Please input your E-mail!",
                  },
                ]}
              >
                <Input/>
              </Form.Item>
              </div>
              </div>
            </Form>
          
        </div>
      </div>
    </>
  );
}

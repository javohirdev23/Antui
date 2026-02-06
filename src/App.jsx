import { useState } from "react";
import { Button, Flex, Tooltip, message, Upload } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { CommentOutlined, CustomerServiceOutlined } from "@ant-design/icons";
import { FloatButton, Switch } from "antd";
import { Pagination } from "antd";
import { Steps } from "antd";
import { Tabs } from "antd";
import { AutoComplete, Space } from "antd";
import { Checkbox } from "antd";
import { Form, Input, Select } from "antd";
import { Rate } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { UserOutlined } from "@ant-design/icons";
import { Avatar, Badge } from "antd";
import { ClockCircleOutlined } from "@ant-design/icons";
import { Card } from "antd";
import { Carousel } from "antd";
import { Empty } from "antd";
import { Image } from "antd";
import { Segmented } from 'antd';
import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';
import {  Col, Row, Statistic } from 'antd';

const contentStyle = {
  margin: 0,
  height: "160px",
  color: "#fff",
  lineHeight: "160px",
  textAlign: "center",
  background: "#364d79",
};
const props = {
  name: "file",
  action: "https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload",
  headers: {
    authorization: "authorization-text",
  },
  onChange(info) {
    if (info.file.status !== "uploading") {
      console.log(info.file, info.fileList);
    }
    if (info.file.status === "done") {
      message.success(`${info.file.name} file uploaded successfully`);
    } else if (info.file.status === "error") {
      message.error(`${info.file.name} file upload failed.`);
    }
  },
};
const layout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 16 },
};
const tailLayout = {
  wrapperCol: { offset: 8, span: 16 },
};
const mockVal = (str, repeat = 1) => ({
  value: str.repeat(repeat),
});
const content = "This is a content";
const items = [
  {
    title: "Finished",
    content,
  },
  {
    title: "In Process",
    content,
  },
  {
    title: "Waiting",
    content,
  },
];
const onChange = (e) => {
  console.log(`checked = ${e.target.checked}`);
};
function App() {
  const [show, setShow] = useState(true);
  const [open, setOpen] = useState(true);
  const [options, setOptions] = useState([]);
  const [anotherOptions, setAnotherOptions] = useState([]);
  const getPanelValue = (searchText) =>
    !searchText
      ? []
      : [mockVal(searchText), mockVal(searchText, 2), mockVal(searchText, 3)];
  const [form] = Form.useForm();
  const onGenderChange = (value) => {
    switch (value) {
      case "male":
        form.setFieldsValue({ note: "Hi, man!" });
        break;
      case "female":
        form.setFieldsValue({ note: "Hi, lady!" });
        break;
      case "other":
        form.setFieldsValue({ note: "Hi there!" });
        break;
      default:
    }
  };
  const onFinish = (values) => {
    console.log(values);
  };
  const onReset = () => {
    form.resetFields();
  };
  const onFill = () => {
    form.setFieldsValue({ note: "Hello world!", gender: "male" });
  };
  return (
    <>
      <div className="w-300 mx-auto flex gap-4 pt-10 ">
        <Button type="primary">Button</Button>
        <Button type="link">Link Button</Button>
        <Flex gap="small" vertical>
          <Flex wrap gap="small">
            <Tooltip title="search">
              <Button type="primary" shape="circle" icon={<SearchOutlined />} />
            </Tooltip>
            <Button type="primary" shape="circle">
              A
            </Button>
            <Button type="primary" icon={<SearchOutlined />}>
              Search
            </Button>
            <Tooltip title="search">
              <Button shape="circle" icon={<SearchOutlined />} />
            </Tooltip>
            <Button icon={<SearchOutlined />}>Search</Button>
          </Flex>
        </Flex>
        <Pagination defaultCurrent={1} total={50} />;
        <Steps current={1} status="error" items={items} />;
      </div>
      <div className="w-300 mx-auto flex gap-5 pt-10 items-center">
        <Switch onChange={setOpen} checked={open} style={{ margin: 16 }} />
        <FloatButton.Group
          open={open}
          trigger="click"
          style={{ insetInlineEnd: 24 }}
          icon={<CustomerServiceOutlined />}
        >
          <FloatButton />
          <FloatButton />
          <FloatButton icon={<CommentOutlined />} />
        </FloatButton.Group>
        <FloatButton.Group
          open={open}
          shape="square"
          trigger="click"
          style={{ insetInlineEnd: 88 }}
          icon={<CustomerServiceOutlined />}
        >
          <FloatButton />
          <FloatButton />
          <FloatButton icon={<CommentOutlined />} />
        </FloatButton.Group>
        <Tabs
          defaultActiveKey="1"
          centered
          items={Array.from({ length: 3 }).map((_, i) => {
            const id = String(i + 1);
            return {
              label: `Tab ${id}`,
              key: id,
              children: `Content of Tab Pane ${id}`,
            };
          })}
        />
        <Space vertical style={{ width: "100%" }}>
          <AutoComplete
            options={options}
            showSearch={{
              onSearch: (text) => setOptions(getPanelValue(text)),
            }}
            status="error"
            style={{ width: 200 }}
          />
          <AutoComplete
            options={anotherOptions}
            showSearch={{
              onSearch: (text) => setAnotherOptions(getPanelValue(text)),
            }}
            status="warning"
            style={{ width: 200 }}
          />
        </Space>
        <Checkbox onChange={onChange}>Checkbox</Checkbox>;
        <Form
          {...layout}
          form={form}
          name="control-hooks"
          onFinish={onFinish}
          style={{ maxWidth: 600 }}
        >
          <Form.Item name="note" label="Note" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="gender" label="Gender" rules={[{ required: true }]}>
            <Select
              allowClear
              placeholder="Select a option and change input text above"
              onChange={onGenderChange}
              options={[
                { label: "male", value: "male" },
                { label: "female", value: "female" },
                { label: "other", value: "other" },
              ]}
            />
          </Form.Item>
          <Form.Item
            noStyle
            shouldUpdate={(prevValues, currentValues) =>
              prevValues.gender !== currentValues.gender
            }
          >
            {({ getFieldValue }) =>
              getFieldValue("gender") === "other" ? (
                <Form.Item
                  name="customizeGender"
                  label="Customize Gender"
                  rules={[{ required: true }]}
                >
                  <Input />
                </Form.Item>
              ) : null
            }
          </Form.Item>
          <Form.Item {...tailLayout}>
            <Space>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
              <Button htmlType="button" onClick={onReset}>
                Reset
              </Button>
              <Button type="link" htmlType="button" onClick={onFill}>
                Fill form
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </div>
      <div className="w-300 mx-auto items-center pt-10 gap-5 flex">
        <Rate />
        <Upload {...props}>
          <Button icon={<UploadOutlined />}>Click to Upload</Button>
        </Upload>
        <Space size={24}>
          <Badge count={1}>
            <Avatar shape="square" icon={<UserOutlined />} />
          </Badge>
          <Badge dot>
            <Avatar shape="square" icon={<UserOutlined />} />
          </Badge>
        </Space>
        <Space>
          <Switch checked={show} onChange={() => setShow(!show)} />
          <Badge count={show ? 11 : 0} showZero color="#faad14" />
          <Badge count={show ? 25 : 0} />
          <Badge
            count={
              show ? <ClockCircleOutlined style={{ color: "#f5222d" }} /> : 0
            }
          />
          <Badge
            className="site-badge-count-109"
            count={show ? 109 : 0}
            style={{ backgroundColor: "#52c41a" }}
          />
        </Space>
        <Card title="Card title" variant="borderless" style={{ width: 300 }}>
          <p>Card content</p>
          <p>Card content</p>
          <p>Card content</p>
        </Card>
      </div>
      <div className="w-300 mx-auto flex items-center gap-5 pt-10 pb-20">
        <Empty />
        <Image
          width={200}
          alt="basic image"
          src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png?x-oss-process=image/blur,r_50,s_50/quality,q_1/resize,m_mfit,h_200,w_200"
          preview={{
            src: "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png",
          }}

        />
          <Segmented
    options={['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly']}
    onChange={value => {
      console.log(value); // string
    }}
  />
  <Row gutter={16}>
    <Col span={12}>
      <Card variant="borderless">
        <Statistic
          title="Active"
          value={11.28}
          precision={2}
          styles={{ content: { color: '#3f8600' } }}
          prefix={<ArrowUpOutlined />}
          suffix="%"
        />
      </Card>
    </Col>
    <Col span={12}>
      <Card variant="borderless">
        <Statistic
          title="Idle"
          value={9.3}
          precision={2}
          styles={{ content: { color: '#cf1322' } }}
          prefix={<ArrowDownOutlined />}
          suffix="%"
        />
      </Card>
    </Col>
  </Row>
      </div>
    </>
  );
}

export default App;

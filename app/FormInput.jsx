"use client"
import { Form, Input, Select, DatePicker, Radio, Button, Typography, message } from 'antd'

const { Option } = Select
const { TextArea } = Input
const { Title } = Typography

function FormInput() {

    function onFinish(values) {
        const formattedValues = {
            ...values,
            birthday: values.birthday ? values.birthday.format('DD-MM-YYYY') : null,
        }
        console.log('Form data:', formattedValues)
        message.success('Form submitted successfully!')
    }

    return (
        <div style={{ padding: '24px', textAlign: 'center' }} className='bg-gray-600'>
            <Title level={2} style={{ color: 'white' }}>
                User Registration
            </Title>

            <Form
                name="user_form"
                onFinish={onFinish}
                layout="vertical"
                style={{
                backgroundColor: '#fff',
                padding: '24px',
                borderRadius: '8px',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                }}
            >
                <Form.Item
                    label="Username"
                    name="username"
                    rules={[{ required: true, message: 'Enter your username!' }]}
                >
                    <Input placeholder="Username" />
                </Form.Item>

                <Form.Item
                    label="Password"
                    name="password"
                    rules={[{ required: true, message: 'Enter your password!' }]}
                >
                    <Input.Password placeholder="Password" />
                </Form.Item>

                <Form.Item
                    label="Bio"
                    name="bio"
                >
                    <TextArea rows={4} placeholder="Write about yourself" />
                </Form.Item>

                <Form.Item
                    label="Gender"
                    name="gender"
                    rules={[{ required: true, message: 'Seelect your gender!' }]}
                >
                    <Select placeholder="Select your gender">
                        <Option value="Male">Male</Option>
                        <Option value="Female">Female</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    label="Birthday"
                    name="birthday"
                    rules={[{ required: true, message: 'Select your birthday date' }]}
                >
                    <DatePicker classname="w-full" />
                </Form.Item>

                <Form.Item
                    label="Subscribe to Newsletter"
                    name="subscribe"
                    initialValue="Yes"
                >
                    <Radio.Group>
                        <Radio value="Yes">Yes</Radio>
                        <Radio value="No">No</Radio>
                    </Radio.Group>
                </Form.Item>

                <Form.Item>
                    <Button type="primary" htmlType="submit">
                        Submit
                    </Button>
                </Form.Item>
            </Form>
        </div>
    )
}

export default FormInput

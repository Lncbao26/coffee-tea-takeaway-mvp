import { useEffect, useState } from 'react'
import { Table, Button, Typography, Tag, Image,Popconfirm,Modal,Form,Input,InputNumber, Select,Space,message } from 'antd'

import { createDrink, deleteDrink, getDrinks, updateDrink } from '../api/drinksApi'
import { CATEGORY_OPTIONS, getCategoryLabel } from '../constants/categories'

export default function AdminDrinksPage() {
  const [drinks, setDrinks] = useState([])
  const [loading, setLoading] = useState(true)

  const loadDrinks = async () => {
    setLoading(true)
    try {
      setDrinks(await getDrinks())
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }
    const handleDelete = async (id)=>{
        try {
            await deleteDrink(id) // chờ xóa xong rồi mới tải lại danh sách
            message.success('Đã xóa món')
            await loadDrinks()
        } catch (err) {
            console.error(err)
            message.error('Không xóa được món')
        }
    }
    const [modalOpen, setModalOpen] = useState(false)
const [editing, setEditing] = useState(null)
const [saving, setSaving] = useState(false)

const openAdd = () => {
  setEditing(null)
  setModalOpen(true)
}

const openEdit = (drink) => {
  setEditing(drink)
  setModalOpen(true)
}

const handleSave = async (values) => {
  setSaving(true)
  try {
    if (editing) await updateDrink(editing.id, values)   // sửa
    else await createDrink(values)               // thêm
    
    setModalOpen(false)
    message.success('Đã lưu món')
    loadDrinks()
  } catch (err) {
    console.error(err)
    message.error(err.response?.data?.error ?? 'Không lưu được món')
  } finally {
    setSaving(false)
  }
}
  useEffect(() => {
    loadDrinks()
  }, [])

  const columns = [
    { title: 'Ảnh', 
        dataIndex: 'image', 
        render: (image) => <Image src={image} width={56} height={56} preview={false} /> },
    { title: 'Tên món', dataIndex: 'name' },
    { title: 'Giá', 
        dataIndex: 'price', 
        render: (price) => `${price}đ` },
    { title: 'Loại', dataIndex: 'category', render: (value) => <Tag>{getCategoryLabel(value)}</Tag> },
    {title:"Thao tác",
        render:(_,drink)=> (
            <Space>
                <Button onClick={() => openEdit(drink)}>Sửa</Button>
                <Popconfirm 
                  title={`Xóa món "${drink.name}"?`} 
                  okText="Xóa" cancelText="Hủy" 
                  onConfirm={() => handleDelete(drink.id)}>
                    <Button danger>Xóa</Button>
                </Popconfirm>
            </Space>
        )
        
    }
]

  return (
    <div style={{ padding: 24 }}>
      <Typography.Title level={3}>Quản lý món</Typography.Title>
      <Button type="primary" onClick={openAdd}>Thêm món</Button>
      <Table columns={columns} dataSource={drinks} rowKey="id" loading={loading} pagination={{ pageSize: 5 }} />
        <Modal
  title={editing ? 'Sửa món' : 'Thêm món mới'}
  open={modalOpen}
  onCancel={() => setModalOpen(false)}
  footer={null}
  destroyOnHidden
>
  <Form layout="vertical" onFinish={handleSave} initialValues={editing ?? { category: 'Coffee' }}>
    <Form.Item label="Tên món" name="name" rules={[{ required: true, message: 'Vui lòng nhập tên món' }]}>
      <Input />
    </Form.Item>
    <Form.Item label="Giá (đồng)" name="price" rules={[{ required: true, message: 'Vui lòng nhập giá' }]}>
      <InputNumber min={1000} step={1000} style={{ width: '100%' }} />
    </Form.Item>
    <Form.Item label="Loại" name="category">
      <Select options={CATEGORY_OPTIONS} />
    </Form.Item>
    <Form.Item label="Link ảnh (không bắt buộc)" name="image">
      <Input />
    </Form.Item>
    <Space>
      <Button type="primary" htmlType="submit" loading={saving}>Lưu</Button>
      <Button onClick={() => setModalOpen(false)}>Hủy</Button>
    </Space>
  </Form>
</Modal>
    </div>
  )
}
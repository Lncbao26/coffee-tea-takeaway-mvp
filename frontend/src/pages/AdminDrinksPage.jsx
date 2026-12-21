import { useEffect, useState } from 'react'
import { Table, Button, Typography, Tag, Image,Popconfirm,Modal,Form,Input,InputNumber, Select,Space,Alert } from 'antd'

import { deleteDrink,getDrinks } from '../api/drinksApi'

const CATEGORY_LABELS = { Coffee: 'Cà phê', Tea: 'Trà', Other: 'Khác' }
const CATEGORY_OPTIONS = [
  { label: 'Cà phê', value: 'Coffee' },
  { label: 'Trà', value: 'Tea' },
  { label: 'Khác', value: 'Other' },
]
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
        deleteDrink(id)
        loadDrinks()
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
    loadDrinks()
  } catch (err) {
    console.error(err)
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
    { title: 'Loại', dataIndex: 'category', render: (value) => <Tag>{CATEGORY_LABELS[value] ?? 'Khác'}</Tag> },
    {title:"Thao tác",
        render:(_,drink)=> (
             <Popconfirm title={`Xóa món "${drink.name}"?`} okText="Xóa" cancelText="Hủy" onConfirm={() => handleDelete(drink.id)}>
                <Button danger>Xóa</Button>
                <Button onClick={() => openEdit(drink)}>Sửa</Button>
            </Popconfirm>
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
import { data, useNavigate,Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { Button, InputNumber, Table,Typography, Space ,Empty} from "antd"


export default function CartPage(){
    const {items,setQuantity,removeItem,totalAmount} =useCart()
    const navigate = useNavigate()
    if(items.length==0){
        return (
            <div style={{ padding: 24 }}>
                <Empty description="Giỏ hàng đang trống">
                    <Link to="/">
                        <Button type="primary">Xem thực đơn</Button>
                    </Link>
                </Empty>
            </div>
        )
    }
    const columnsCart=[
        {title:"Mon", dataIndex:"name" },
        {title:"Gia", dataIndex:"price"},
        {
            title:"So luong", 
            dataIndex:"quantity", 
            render:(quantity,item)=>(
               <InputNumber
                min={1}
                value={quantity}
                onChange={(value)=>value && setQuantity(item.id,value)}
               />

            )
        },
        {
            title:"Thanh tien",
            render:(_,item)=> `${(item.quantity* item.price)}đ`    
        },
        {
            title:"",
            render:(_,item)=> (
                <Button danger onClick={()=>removeItem(item.id)}>
                    Xoa
                </Button>
            )
        },


    ]

    return (
        <>
        <div style={{ padding: 24 }}>
            <Typography.Title level={3}>Giỏ hàng</Typography.Title>

            <Table columns={columnsCart} dataSource={items} rowKey="id" pagination={false} scroll={{ x: true }} />

            <div style={{ marginTop: 24, textAlign: 'right' }}>
                <Typography.Title level={4}>Tổng cộng: {totalAmount}đ</Typography.Title>
                <Space>
                {/* <Button onClick={() => navigate('/')}>Chọn thêm món</Button> */}
                <Button type="primary" onClick={() => navigate('/checkout')}>
                    Đặt hàng
                </Button>
                </Space>
            </div>
            </div>
        </>
        
    )

    
}
import React, { FC } from "react";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

interface OrderStatusProps {
  params: {
    status: string;
  };
}

const OrderStatus: FC<OrderStatusProps> = async ({ params }) => {
  try {
    const { status } = await params;

    const renderStatus = () => {
      switch (status) {
        case "success":
          return (
            <div className="flex flex-col items-center justify-center gap-3 bg-green-50 p-6 rounded-2xl shadow-md">
              <CheckCircle2 className="w-16 h-16 text-green-600" />
              <h2 className="text-2xl font-bold text-green-700">
                Buyurtma qabul qilindi!
              </h2>
              <p className="text-gray-600">
                Biz tez orada siz bilan bog‘lanamiz.
              </p>
            </div>
          );
        case "reject":
          return (
            <div className="flex flex-col items-center justify-center gap-3 bg-red-50 p-6 rounded-2xl shadow-md">
              <XCircle className="w-16 h-16 text-red-600" />
              <h2 className="text-2xl font-bold text-red-700">
                Buyurtma bekor qilindi!
              </h2>
              <p className="text-gray-600">
                Iltimos, keyinroq qayta urinib ko‘ring.
              </p>
            </div>
          );
        default:
          return (
            <div className="flex flex-col items-center justify-center gap-3 bg-yellow-50 p-6 rounded-2xl shadow-md">
              <Clock className="w-16 h-16 text-yellow-600" />
              <h2 className="text-2xl font-bold text-yellow-700">
                Buyurtma kutilmoqda...
              </h2>
              <p className="text-gray-600">
                Jarayon davom etmoqda, sabr qiling.
              </p>
            </div>
          );
      }
    };

    return (
      <div className="w-full h-screen flex items-center justify-center">
        {renderStatus()}
      </div>
    );
  } catch (error) {
    return <div>
      <h1>Serverda Hatolik</h1>
    </div>
  }
};

export default OrderStatus;

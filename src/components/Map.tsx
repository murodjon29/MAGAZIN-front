import React, { FC } from "react";
import {
  YMaps,
  Map,
  Placemark,
  SearchControl,
  GeolocationControl,
} from "@pbe/react-yandex-maps";

interface StoreType {
  name: string;
  address: string;
  coords: number[];
  phone?: string;
  description?: string;
}

interface MapType {
  stores: StoreType[];
}

interface ContentProps {
  open: boolean;
  name: string;
  adress: string;
}

const ContentModal: FC<ContentProps> = ({ open, adress, name }) => {
  return open ? (
    <div className="absolute bottom-1 right-0 z-30 w-[300px] h-[150px] bg-white rounded-md p-5 shadow-xl">
      <h2 className="text-lg">{name}</h2>
      <p>{adress}</p>
    </div>
  ) : null;
};

const YandexMap: FC<MapType> = ({ stores }) => {
  const [shopDetails, setShopDetails] = React.useState<StoreType>(stores[0]);
  return (
    <div className="relative w-full h-[500px]">
      <YMaps>
        <Map
          width="100%"
          height="100%"
          defaultState={{
            center: [41.5501, 60.633],
            zoom: 13,
          }}
        >
          {stores.map((store, idx) => (
            <Placemark
              key={idx}
              geometry={store.coords}
              onClick={() => {
                setShopDetails(store);
              }}
              options={{
                preset: "islands#redIcon",
                openBalloonOnClick: true,
              }}
            />
          ))}
          <SearchControl options={{ float: "right" }} />
          <GeolocationControl options={{ float: "left" }} />
          <ContentModal
            open={true}
            name={shopDetails.name}
            adress={shopDetails.address}
          />
        </Map>
      </YMaps>
    </div>
  );
};

export default YandexMap;

import { CITIES, PROVINCES } from "./province";

export const Cities = CITIES.map(city => ({
    id: city.id,
    name: city.name,
    province: PROVINCES.find(x => x.id === city.province_id)?.name
}))
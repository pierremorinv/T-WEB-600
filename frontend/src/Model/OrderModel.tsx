import { BodyProductModel } from './BodyProductModel';

export interface Order {
    id: number;
    products: BodyProductModel[];
}

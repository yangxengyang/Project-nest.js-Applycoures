import { IPagination } from "./pagination.interface";
export interface paginationResponse<T> {
    data: T[];
    pagination: IPagination;
}

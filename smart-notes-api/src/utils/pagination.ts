import type { Request } from "express";

export type PaginationResult = {
    pageNumber: number;
    limitNumber: number;
    skip: number;
};

export function getPagination(req: Request): PaginationResult {
    const pageQuery = req.query.page;
    const limitQuery = req.query.limit;

    const pageNumber =
        typeof pageQuery === "string" && Number(pageQuery) > 0
            ? Number(pageQuery)
            : 1;

    const limitNumber =
        typeof limitQuery === "string" && Number(limitQuery) > 0
            ? Number(limitQuery)
            : 10;

    const skip = (pageNumber - 1) * limitNumber;

    return {
        pageNumber,
        limitNumber,
        skip,
    };
}

export function getPaginationMeta(
    totalItems: number,
    pageNumber: number,
    limitNumber: number,
) {
    const totalPages = Math.ceil(totalItems / limitNumber);

    return {
        totalItems,
        totalPages,
        currentPage: pageNumber,
        limit: limitNumber,
        hasNextPage: pageNumber < totalPages,
        hasPreviousPage: pageNumber > 1,
    };
}

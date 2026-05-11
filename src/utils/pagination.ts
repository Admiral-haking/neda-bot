import { Model, Document, FilterQuery, SortOrder } from 'mongoose';

interface PaginationOptions<T> {
    page?: number;
    limit?: number;
    query?: FilterQuery<T>;
    sort?: Record<string, SortOrder>;
    populate?: string | string[];
}

interface PaginationResult<T> {
    data: T[];
    pagination: {
        totalItems: number;
        totalPages: number;
        currentPage: number;
        itemsPerPage: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
}

export async function paginate<T extends Document>(
    model: Model<T>,
    options: PaginationOptions<T> = {}
): Promise<PaginationResult<T>> {
    // Set default values
    const page = options.page || 1;
    const limit = options.limit || 10;
    const query = options.query || {};
    const sort = options.sort || { _id: -1 };

    // Validate inputs
    if (page < 1) throw new Error('Page must be greater than 0');
    if (limit < 1) throw new Error('Limit must be greater than 0');

    const skip = (page - 1) * limit;

    // Create the query
    let queryBuilder = model.find(query)
        .skip(skip)
        .limit(limit)
        .sort(sort);

    // Add population if specified
    if (options.populate) {
        queryBuilder = queryBuilder.populate(options.populate);
    }

    // Execute both queries in parallel
    const [data, totalItems] = await Promise.all([
        queryBuilder.exec(),
        model.countDocuments(query).exec()
    ]);

    // Calculate pagination metadata
    const totalPages = Math.ceil(totalItems / limit);
    const hasNextPage = (page * limit) < totalItems;
    const hasPreviousPage = page > 1;

    return {
        data,
        pagination: {
            totalItems,
            totalPages,
            currentPage: page,
            itemsPerPage: limit,
            hasNextPage,
            hasPreviousPage
        }
    };
}


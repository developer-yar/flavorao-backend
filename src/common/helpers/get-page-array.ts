export const getPageArray = <T>(
  items: Array<T>,
  totalCount: number,
  page: number,
  limit: number,
) => {
  const totalPages = Math.ceil(totalCount / limit);

  return {
    items,
    meta: {
      totalCount,
      page,
      limit,
      totalPages,
      hasPrevPage: page > 1,
      hasNextPage: page < totalPages,
    },
  };
};

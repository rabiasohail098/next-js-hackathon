import food from "./food"; // Importing product schema

export default {
  name: "order",
  type: "document",
  title: "Order",
  fields: [
    {
      name: "userId",
      type: "string",
      title: "User ID",
    },
    {
      name: "name",
      type: "string",
      title: "Name",
    },
    {
      name: "email",
      type: "string",
      title: "Email",
    },
    {
      name: "address",
      type: "string",
      title: "Address",
    },
    {
      name: "city",
      type: "string",
      title: "City",
    },
    {
      name: "state",
      type: "string",
      title: "State",
    },
    {
      name: "zipCode",
      type: "string",
      title: "Zip Code",
    },
    {
      name: "totalAmount",
      type: "number",
      title: "Total Amount",
    },
    {
      name: "status",
      type: "string",
      title: "Status",
      options: {
        list: [
          { title: "Pending", value: "pending" },
          { title: "Processing", value: "processing" },
          { title: "Success", value: "success" },
          { title: "Cancelled", value: "cancelled" },
        ],
      },
    },
    {
      name: "cartItems",
      type: "array",
      title: "Cart Items",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "product",
              type: "reference",
              to: [{ type: "foods" }],
              title: "Food Item",
            },
            {
              name: "title",
              type: "string",
              title: "Product Title",
            },
            {
              name: "category",
              type: "string",
              title: "Category",
            },
            {
              name: "imageUrl",
              type: "string",
              title: "Image URL",
            },
            {
              name: "quantity",
              type: "number",
              title: "Quantity",
            },
            {
              name: "price",
              type: "number",
              title: "Price",
            },
          ],
        },
      ],
    },
  ],
};

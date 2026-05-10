const mongoose = require("mongoose");
const { Schema } = mongoose;

main()
  .then(() => console.log("connection successful"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}

const orderSchema = new Schema({
  items: String,
  price: Number,
});

const customerSchema = new Schema({
  name: String,
  orders: [
    {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
  ],
});

// customerSchema.pre("findOneAndDelete",async()=>{
//     console.log("pre middleware");
// });

customerSchema.post("findOneAndDelete", async (customer) => {
  // console.log("post middleware"+data);
  if (customer.orders.length) {
    let res = await Order.deleteMany({ _id: { $in: customer.orders } });
    console.log(res);
  }
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

const addCustomer = async () => {
  let cust1 = new Customer({
    name: "rohit verma",
  });
  let order1 = await Order.findOne({ items: "chips" });
  let order2 = await Order.findOne({ items: "chocolate" });

  cust1.orders.push(order1);
  cust1.orders.push(order2);

  let res = await cust1.save();
  console.log(res);
};

// addCustomer();

// populate

const findCustomer = async () => {
  let result = await Customer.find({}).populate("orders");
  console.log(result[0]);
};

// findCustomer();

// const addOrders = async () => {
//   let res = await Order.insertMany([
//     {
//       items: "Samosa",
//       price: 10,
//     },
//     {
//       items: "chips",
//       price: 10,
//     },
//     {
//       items: "chocolate",
//       price: 40,
//     },
//   ]);
//   console.log(res);
// };

// addOrders();

// deletion functions
const addCust = async () => {
  let newCust = new Customer({
    name: "meeta kain",
  });
  let newOrd = new Order({
    items: "Banana",
    price: "50",
  });

  newCust.orders.push(newOrd);
  await newOrd.save();
  await newCust.save();
  console.log("added new Customer");
};
addCust();

const deleteCut = async () => {
  let data = await Customer.findByIdAndDelete("6a002a458355f9a9ef8f7733");
  console.log(data);
};
// deleteCut();

import { useState } from "react";

function Bill() {
  const [Product, Setproduct] = useState("");
  const [Price, SetPrice] = useState("");
  const [Qty, SetQty] = useState("");
  //const [amount, SetAmount] = useState("");
  const [items, SetItems] = useState([]);
  const Handlesubmit = (e) => {
    e.preventDefault();
    const newItem = {
      id: Date.now(),
      Product: Product,
      Price: Price,
      Qty: Qty,
      amount: Number(Price) * Number(Qty),
    };
    SetItems([...items, newItem]);
    Setproduct("");
    SetPrice("");
    SetQty("");
  };
  const grandtotal = items.reduce((total, item) => {
    return total + item.amount;
  }, 0);
  const deleteitem = (id) => {
    SetItems(items.filter((items) => items.id !== id));
  };
  const increaseqty = (id) => {
    const newitems = items.map((item) => {
      if (item.id === id) {
        const newQty = Number(item.Qty) + 1;
        return {
          ...item,
          Qty: newQty,
          amount: Number(item.Price) * newQty,
        };
      } else {
        return item;
      }
    });
    SetItems(newitems);
  };
  const decreaseqty = (id) => {
    const newitems = items.map((item) => {
      if (item.id === id && item.Qty > 1) {
        const newQty = Number(item.Qty) - 1;
        return {
          ...item,
          Qty: newQty,
          amount: Number(item.Price) * newQty,
        };
      } else {
        return item;
      }
    });
    SetItems(newitems);
  };
  return (
    <>
      <form onSubmit={Handlesubmit}>
        <div className="container mt-5">
          <div className="row justify-content-center">
            <div className="card-header text-white bg-primary fw-50">
              <h3>Billing System Using UseState</h3>
            </div>
            <div className="mb-3">
              <div className="card shadow">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <label className="form-label fw-50">Product Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={Product}
                      onChange={(e) => {
                        Setproduct(e.target.value);
                      }}
                    ></input>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-50">Product Price</label>
                    <input
                      type="text"
                      className="form-control"
                      value={Price}
                      onChange={(e) => {
                        SetPrice(e.target.value);
                      }}
                    ></input>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-50">Product Qty</label>
                    <input
                      type="text"
                      className="form-control"
                      value={Qty}
                      onChange={(e) => {
                        SetQty(e.target.value);
                      }}
                    ></input>
                  </div>
                  <div className="text-center mt-3">
                    <button className="btn btn-primary text-center">
                      Add Item
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
      <div className="container mt-5">
        <table className="table table-bordered table-striped table-hover">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.Product}</td>
                <td>{item.Price}</td>
                <td>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      increaseqty(item.id);
                    }}
                  >
                    +
                  </button>
                  {item.Qty}
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      decreaseqty(item.id);
                    }}
                  >
                    -
                  </button>
                </td>
                <td>{item.amount}</td>
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => {
                      deleteitem(item.id);
                    }}
                  >
                    Delete Item
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="text-end mt-3">
          <h4>Grand Total:{grandtotal}</h4>
        </div>
      </div>
    </>
  );
}

export default Bill;

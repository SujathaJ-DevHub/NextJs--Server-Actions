import DBConnection from "@/app/lib/config/connection";
import MobileModel from "@/app/lib/models/Mobile";

const Page = () => {
  const addProductHandler = async (formData) => {
    "use server";
    await DBConnection();
    console.log("Server actions activated");
    const title = formData.get("title");
    const model = formData.get("model");
    const price = formData.get("price");
    console.log({ title, model, price });

    await MobileModel.create({ title: title, model: model, price: price });
    console.log("Moile added succesfully");
  };
  return (
    <div>
      <form action={addProductHandler}>
        <h1>Server Actions</h1>
        <input type="text" name="title" /> <br />
        <input type="text" name="model" /> <br />
        <input type="text" name="price" /> <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
export default Page;

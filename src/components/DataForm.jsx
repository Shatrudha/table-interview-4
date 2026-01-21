import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addRow } from "../tableSlice";

export default function DataForm() {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    dispatch(addRow({ id: Date.now(), ...data }));
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-4 rounded shadow grid gap-3"
    >
      <h2 className="text-lg font-semibold">Add New Record</h2>

      <input
        {...register("name", { required: "Name is required" })}
        placeholder="Name"
        className="border p-2 rounded"
      />
      {errors.name && <p className="text-red-500">{errors.name.message}</p>}

      <input
        {...register("email", {
          required: "Email required",
          pattern: { value: /^\S+@\S+$/, message: "Invalid email" },
        })}
        placeholder="Email"
        className="border p-2 rounded"
      />
      {errors.email && <p className="text-red-500">{errors.email.message}</p>}

      <input
        {...register("phone", { required: "Phone required" })}
        placeholder="Phone"
        className="border p-2 rounded"
      />

      <input
        {...register("industry", { required: "Industry required" })}
        placeholder="Industry"
        className="border p-2 rounded"
      />

      <button className="bg-blue-600 text-white py-2 rounded">
        Submit
      </button>
    </form>
  );
}

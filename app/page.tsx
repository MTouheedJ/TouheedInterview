import Image from "next/image";
import { Table } from "./Component/TableTemplate/Table";
import SalesGraph from "./Component/Graphs/SalesGraph";
import { data } from "./Component/content";
import { NavBar } from "./Component/NavBar/NavBar";

export default function Home() {
  return (
    <>
      <NavBar />

      <div className="w-[1000px] mx-auto mt-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-blue-400">
            Overview of your sales perfomance and customer interactions
          </p>
        </div>
        <div className="mb-10">
          <p className="text-2xl font-bold mb-5">Sales Performance</p>

          <SalesGraph salesPerMonth={data[0].salesPerMonth} />
        </div>
        <div className="">
          <p className="text-2xl font-bold mb-5">Customer Overview</p>
          <Table />
        </div>
      </div>
    </>
  );
}

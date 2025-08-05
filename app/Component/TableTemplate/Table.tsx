import { data } from "../content";

export function Table() {
  return (
    <div className="w-[1000px] mx-auto  border border-gray-500 rounded-xl">
      <table className="w-full p-5">
        <thead>
          <tr className="text-start">
            <th>Name</th>
            <th>Contact</th>
            <th>Last Interaction</th>
            <th>Status</th>
          </tr>
        </thead>
        {data.map((item, index) => (
          <tbody key={index}>
            <tr>
              <td>{item.name}</td>
              <td>{item.contact}</td>
              <td>{item.lastInteraction}</td>
              <td className="w-[50px] bg-gray-300 rounded-full py-3">
                {item.status}
              </td>
            </tr>
          </tbody>
        ))}
      </table>
    </div>
  );
}

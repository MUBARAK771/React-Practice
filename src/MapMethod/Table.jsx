import React from 'react'
import image from '../image/penne chicken.png'

const Table = () => {
      const message = [
        {
          seriaNunber: "1",
          Name: "Mubarak",
          Gmail: "mubarakabdulsalam",
          Profile: <img src={image} alt="" />,
        },
      ];
  return (
    <div>
      <table className="table">
        <tr>
          <th>S/N</th>
          <th>NAME</th>
          <th>GMAIL</th>
          <th>PROFILE PICTURE</th>
        </tr>
        {message.map((tableData, index) => (
          <tr key={index}>
            <td>{tableData.seriaNunber}</td>
            <td>{tableData.Name}</td>
            <td>{tableData.Gmail}</td>
            <td>{tableData.Profile}</td>
          </tr>
        ))}
        {message.map((tableData, index) => (
          <tr key={index}>
            <td>{tableData.seriaNunber}</td>
            <td>{tableData.Name}</td>
            <td>{tableData.Gmail}</td>
            <td>{tableData.Profile}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}

export default Table
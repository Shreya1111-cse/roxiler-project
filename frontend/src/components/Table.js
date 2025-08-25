import React from 'react';

const Table = ({ columns, data }) => {
  if (!data || data.length === 0) {
    return <p>No data to display.</p>;
  }

  return (
    <figure>
      <table role="grid">
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th key={index} scope="col">{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((col, colIndex) => (
                <td key={colIndex}>{row[col.accessor]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
};

export default Table;
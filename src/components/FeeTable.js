const FeeTable = ({ fees, onPay }) => {
  return (
    <table style={{ width: "100%", color: "white" }}>
      <thead>
        <tr>
          <th>Student</th>
          <th>Total</th>
          <th>Pending</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {fees.map(fee => (
          <tr key={fee.id}>
            <td>{fee.studentName}</td>
            <td>₹{fee.totalFee}</td>
            <td>₹{fee.pendingAmount}</td>
            <td>
              {fee.pendingAmount > 0 && (
                <button onClick={() => onPay(fee.id)}>
                  Pay
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default FeeTable;

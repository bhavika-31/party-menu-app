import React from "react";

export default function Alert(props) {
  const captialize = (word) => {
    const lo = word.toLowerCase();
    return lo.charAt(0).toUpperCase() + lo.slice(1).toLowerCase();
  };
  return (
    props.alert && (
      <div>
        <div
          className={`alert alert-${props.alert.type} alert-dismissible fade show`}
          role="alert"
        >
          <strong>{captialize(props.alert.type)} : </strong>
          {props.alert.msg}
        </div>
      </div>
    )
  );
}

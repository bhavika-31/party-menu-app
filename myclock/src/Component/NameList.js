import React from "react";
import Person from "./Person";

function NameList() {
  const Persons = [
    {
      id: 1,
      name: "Bhavika",
      Occ: "student",
      skills: "React",
    },
    {
      id: 2,
      name: "Vandana",
      Occ: "Dietian",
      skills: "Food Science",
    },
    {
      id: 3,
      name: "Kavi",
      Occ: "Non-IT",
      skills: "Cyber Security",
    },
    {
      id: 4,
      name: "Goutham",
      Occ: "Doctor",
      skills: "Neurology",
    },
  ];
  //   const List = ["bhavika", "Vandana", "Sreeja"];
  //   const namelist = List.map((name) => <h1>{name}</h1>);
  const personList = Persons.map((x) => <Person key={x.id} p={x} />);
  return (
    <div>
      {/* {namelist} */}

      {personList}

      {/* <h1>{List[0]}</h1>
      <h1>{List[1]}</h1>
      <h1>{List[2]}</h1> */}
    </div>
  );
}

export default NameList;

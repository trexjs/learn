import React from "react";
import Select from "react-select";

const MultiSelect = ({ options, selectedOptions, onChange }: any) => {
  return (
    <Select
      options={options}
      value={selectedOptions}
      onChange={onChange}
      isMulti
      closeMenuOnSelect={false}
      className="w-full"
      classNamePrefix="react-select"
    />
  );
};

export default MultiSelect;

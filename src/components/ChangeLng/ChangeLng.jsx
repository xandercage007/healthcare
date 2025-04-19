import React from "react";
import { MenuItem, Select, FormControl, InputLabel } from "@mui/material";
import { useTranslation } from "react-i18next";
export default function ChangeLng(styles) {
  const { i18n } = useTranslation();

  const handleChange = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <FormControl variant="outlined" size="small" fullWidth {...styles}>
      <InputLabel id="language-select-label">Language</InputLabel>
      <Select
        fullWidth
        labelId="language-select-label"
        value={i18n.language}
        onChange={handleChange}
        label="Language"
      >
        <MenuItem value="en">English</MenuItem>
        <MenuItem value="de">Deutsch</MenuItem>
      </Select>
    </FormControl>
  );
}

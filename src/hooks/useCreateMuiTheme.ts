// import {useTranslation} from "react-i18next";
import { Padding } from "@mui/icons-material";
import {createTheme} from "@mui/material/styles";
import { useTranslation } from "react-i18next";

export default function useCreateMuiTheme() {
  // const {
  //   i18n: { dir, language },
  // } = useTranslation();
  const dir = () => "rtl";
  const language = "fa";

  // Configuration for rtl theme
  const textFieldRight =
    dir() === "rtl"
      ? {
          "& .MuiInputBase-input": { zIndex: 9 },
          "& .MuiSelect-icon": {
            zIndex: 99999,
          },
          "& .MuiFormHelperText-root": {
            color: "red",
            fontWeight: 500,
          },
          "& label": {
            transformOrigin: "top right",
            left: "auto",
            right: "30px",
            fontSize: "16px",
            top: "-10px",
          },
          "& label.Mui-focused": {
            color: "black",
            fontSize: "16px",
            top: "-10px",
          },
          "& fieldset legend": { textAlign: "right" },
          "& .MuiAutocomplete-endAdornment": {
            left: "0 !important",
            right: "auto !important",
          },
          "& .MuiInputBase-root.MuiAutocomplete-inputRoot": {
            paddingRight: "12px !important",
          },

          "& .MuiInputBase-root.Mui-focused": { border: "none" },
          "& .MuiInputBase-root .MuiOutlinedInput-input": {
            boxShadow: "none",
            borderColor: "var(--primary-color)",
            paddingBlock: "12.5px",
          },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--second-color)", // Set outline border color
          },
          "& .MuiInputBase-input::placeholder": {
            color: "var(--second-color)", // Change the placeholder text color
          },
          "& .MuiInputBase-root.MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline":
            {
              borderColor: "none",
              borderWidth: "1px",
              backgroundColor: "white",
            },
          "& .MuiInputBase-root.MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline":
            {
              borderColor: "var(--primary-color)",
              borderWidth: "1px",
            },
          "& .MuiInputBase-root.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
            {
              borderColor: "var(--primary-color)",
              borderWidth: "1px",
            },
        }
      : {
          "& .MuiInputLabel-root": {
            color: "black",
            fontSize: "16px",
            top: "-10px",
          },
          "& .MuiFormLabel-root.Mui-focused": {
            color: "black",
            top: "-10px",
          },
          "& .MuiInputBase-root.Mui-focused": { border: "none" },
          "& .MuiInputBase-root .MuiOutlinedInput-input": {
            boxShadow: "none",
            paddingBlock: "12.5px",
          },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--second-color)", // Set outline border color
          },
          "& .MuiInputBase-input::placeholder": {
            color: "var(--second-color)", // Change the placeholder text color
          },
          "& .MuiInputBase-root.MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline":
            {
              borderColor: "none",
              borderWidth: "1px",
              backgroundColor: "white",
            },
          "& .MuiInputBase-root.MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline":
            {
              borderColor: "var(--primary-color)",
              borderWidth: "1px",
            },
          "& .MuiInputBase-root.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
            {
              borderColor: "var(--primary-color)",
              borderWidth: "1px",
            },
          "& .MuiInputBase-input": { zIndex: 9 },
          "& .MuiSelect-icon": {
            zIndex: 99999,
          },
          "& .MuiFormHelperText-root": {
            color: "red",
            fontWeight: 500,
          },
        };
  const typographyFontFamilyPersian =
    language !== "en"
      ? { fontFamily: "iransans, sans-serif", color: "white" }
      : {
          fontFamily: "iransans, Roboto, Helvetica, Arial, sans-serif",
          color: "white",
          button: { textTransform: "none" },
          textAlign: "right",
        };
  const muiButton = {
    color: "--text-color",
    background: "var(--secondary-color)",
    minHeight: "0",
    minWidth: "0",
    border: "1px solid white",
  };
  return createTheme({
    typography: typographyFontFamilyPersian,
    components: {
      MuiTextField: {
        styleOverrides: { root: { ...textFieldRight } },
      },
      MuiButton: {
        styleOverrides: { root: { ...muiButton } },
      },
    },
  });
}
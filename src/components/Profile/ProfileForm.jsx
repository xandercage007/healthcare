import {
  Box,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Typography,
  Button,
  Grid,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useUpdateProfileMutation } from "../../pages/profile/endpoints";
import { setProfileInfoAction } from "../../slices/authSlice";
import { toast } from "react-toastify";
// import { updateProfile } from "@/store/profileSlice"; // مسیر دقیق رو طبق ساختار خودت تنظیم کن
import PhoneInput from "react-phone-input-2";

const ProfileForm = () => {
  const { t } = useTranslation();
  const profile = useSelector((state) => state.auth.profile);
  const dispatch = useDispatch();
  const [updateProfile] = useUpdateProfileMutation();
  const [formData, setFormData] = useState(profile);
  const [emergencyNumber, setEmergencyNumber] = useState("");
  const [showFull, setShowFull] = useState(false);
  //  [
  //    {  "Illiterate":"0" },
  //    {  "Incomplete high school or less":"1" },
  //    {  "Diploma":"2" },
  //    { "Associate degree or Technical & Vocational Organization":"3" },
  //    { "Bachelor or more":"4" },
  //  ];
  const edu = {
    0: t("Profile.Illiterate"),
    1: t("Profile.HighSchool"),
    2: t("Profile.Diploma"),
    3: t("Profile.Associate"),
    4: t("Profile.Bachelor"),
  };
  useEffect(() => {
    if (profile) setFormData(profile);
  }, [profile]);

  const handleChange = (e) => {
    console.log(e);

    const { name, value } = e.target || "";

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (newDate) => {
    setFormData((prev) => ({
      ...prev,
      birthdate: newDate ? newDate.format("YYYY-MM-DD") : null,
    }));
  };

  const handleSubmit = () => {
    // dispatch(setProfileInfoAction(formData));
    const finalEmergencyNumber =
      emergencyNumber.length >= 6 ? `+${emergencyNumber}` : emergencyNumber;
    const finalEducation = Object.keys(edu).find(
      (key) => edu[key] === formData.education
    );
    updateProfile({
      ...formData,
      emergency_number: finalEmergencyNumber,
      education: finalEducation,
    }).then((res) => {
      if (res.data.status === 200) {
        toast.success(t("ToastMessage.SuccessProfileUpdated"));
      }
      // dispatch(setProfileInfoAction(formData));

      // window.location.reload();
    });
  };

  return (
    <Box
      sx={{
        borderRadius: "1.5rem",
        bgcolor: "white",
        maxWidth: 600,
        mt: 5,
        display: "flex",
        flexDirection: "column",
        gap: 3,
      }}
    >
      <Typography variant="h5" textAlign="center" gutterBottom>
        {t("Profile.EditProfile")}
      </Typography>

      <TextField
        label={t("Profile.FirstName")}
        name="first_name"
        value={formData.first_name || ""}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        label={t("Profile.LastName")}
        name="last_name"
        value={formData.last_name || ""}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        label={t("Profile.FatherName")}
        name="father_name"
        value={formData.father_name || ""}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        label={t("Profile.Phone")}
        name="phone_number"
        value={formData.phone_number || ""}
        onChange={handleChange}
        fullWidth
      />

      {emergencyNumber.length >= 6 ? (
        <PhoneInput
          inputClass="!w-full min-h-12"
          country={"nl"}
          value={emergencyNumber}
          onChange={(e) => setEmergencyNumber(e)}
          inputProps={{
            name: "emergency_number",
            autoFocus: true,
          }}
          enableSearch
          placeholder={t("Profile.EmergencyNumber")}
        />
      ) : (
        <TextField
          type="tel"
          label={t("Profile.EmergencyNumber")}
          name="emergency_number"
          value={emergencyNumber}
          onChange={(e) => setEmergencyNumber(e.target.value)}
          fullWidth
        />
      )}
      <FormControl fullWidth>
        <InputLabel>{t("Profile.Gender")}</InputLabel>
        <Select
          name="gender"
          value={formData.gender || ""}
          onChange={handleChange}
          label={t("Profile.Gender")}
        >
          <MenuItem value="male">{t("Profile.Male")}</MenuItem>
          <MenuItem value="female">{t("Profile.Female")}</MenuItem>
          <MenuItem value="other">{t("Profile.Others")}</MenuItem>
        </Select>
      </FormControl>

      <FormControl fullWidth>
        <InputLabel>{t("Profile.MaritalStatus")}</InputLabel>
        <Select
          name="marital_status"
          value={formData.marital_status || ""}
          onChange={handleChange}
          label={t("Profile.MaritalStatus")}
        >
          <MenuItem value="single">{t("Profile.Single")}</MenuItem>
          <MenuItem value="married">{t("Profile.Married")}</MenuItem>
          <MenuItem value="married">{t("Profile.Widowed")}</MenuItem>
          <MenuItem value="married">{t("Profile.Divorced")}</MenuItem>
        </Select>
      </FormControl>

      <TextField
        label={t("Profile.Country")}
        name="country"
        value={formData.country || ""}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        label={t("Profile.State")}
        name="state"
        value={formData.state || ""}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        label={t("Profile.City")}
        name="city"
        value={formData.city || ""}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        label={t("Profile.ZipCode")}
        name="zip_code"
        type="number"
        value={formData.zip_code || ""}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        label={t("Profile.Address")}
        name="address_detail"
        value={formData.address_detail || ""}
        onChange={handleChange}
        fullWidth
        multiline
      />

      <TextField
        label={t("Profile.BirthDate")}
        name="birthdate"
        type="date"
        value={formData.birthdate || ""}
        onChange={handleChange}
        fullWidth
        InputLabelProps={{
          shrink: true,
        }}
      />

      <FormControl fullWidth>
        <InputLabel>{t("Profile.EmploymentStatus")}</InputLabel>
        <Select
          name="employment_statue"
          value={formData.employment_statue || ""}
          onChange={handleChange}
          label={t("Profile.EmploymentStatus")}
        >
          <MenuItem value="governmental">{t("Profile.Govermental")}</MenuItem>
          <MenuItem value="both">{t("Profile.Both")}</MenuItem>
          <MenuItem value="self_employed">{t("Profile.SelfEmployed")}</MenuItem>
          <MenuItem value="unemployed">{t("Profile.UnEmployed")}</MenuItem>
        </Select>
      </FormControl>

      <FormControl required fullWidth>
        <InputLabel>{t("Profile.Education")}</InputLabel>
        <Select
          required
          name="education"
          value={Object.keys(edu).find(
            (key) => edu[key] === formData.education
          )}
          onChange={handleChange}
          label={t("Profile.Education")}
        >
          <MenuItem value="0">{t("Profile.Illiterate")}</MenuItem>
          <MenuItem value="2">{t("Profile.Diploma")}</MenuItem>
          <MenuItem value="3">{t("Profile.Associate")}</MenuItem>
          <MenuItem value="4">{t("Profile.Bachelor")}</MenuItem>
          <MenuItem value="1">{t("Profile.HighSchool")}</MenuItem>
        </Select>
      </FormControl>

      <Button
        sx={{
          backgroundColor: "var(--primary-color)",
          color: "var(--text-primary)",
        }}
        onClick={handleSubmit}
      >
        {t("Labels.Submit")}
      </Button>
    </Box>
  );
};

export default ProfileForm;

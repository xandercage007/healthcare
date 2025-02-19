import { Box, Button, TextField, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'

export default function SignUp() {
    const {t} = useTranslation()
    return (
      <Box sx={{
        position:"relative",
        overflow:"hidden",
        backgroundColor:"var(--primary-color)",
        height:"100dvh",
        display:"flex",
        justifyContent:"center",
        flexDirection:"column",
        padding:"3rem 2rem",
        gap:"1.5rem"
      }}>
        <Typography fontSize={"3rem"} color='var(--color-white)' sx={{justifySelf:"flex-start"}}>
          {t("Auth.SignUp")}
        </Typography>
        <div className='absolute -right-28 -top-48 bg-blue-700 w-80 h-80 rounded-full'/>
        <div className='absolute -right-[15%] -bottom-[65%] bg-blue-400 w-[600px] h-[600px] rounded-full'/>
        <TextField
          label={t("Labels.EmailOrMobile")}
        />
        <TextField
          label={t("Labels.Password")}
        />
        <TextField
          label={t("Labels.FirstName")}
        />
        <TextField
          label={t("Labels.LastName")}
        />
        <Button sx={{mt:"10px",mb:"50px"}}>
          {t("Auth.Login")}
        </Button>
      </Box>
    )
}

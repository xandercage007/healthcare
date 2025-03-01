import { Box } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import Header from '../../components/Home/Header'
import Items from '../../components/Home/Items'



export default function Home() {
  const {t} = useTranslation()
  return (
    <Box sx={{
      display:"flex",
      flexDirection:"column",
      backgroundColor:"var(--color-white)"
    }}>
      <Header/>
      <Items/>
    </Box>
  )
}

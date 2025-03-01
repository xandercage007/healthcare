import { Box, Typography } from '@mui/material'
import React from 'react'
import { useTranslation } from 'react-i18next'
import CardItem from '../CardItem/CardItem'
import heart from "../../assets/items/heart.png"
import liver from "../../assets/items/liver.png"
import cells from "../../assets/items/cells.webp"
import brain from "../../assets/items/brain.webp"
export default function Items() {
  const {t}=useTranslation()
  return (
    <div className='flex flex-col gap-4 py-4 px-3'>
      <Box sx={{
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",

      }}>
        <Typography>
          {t("Profile.Condition")}
        </Typography>
        <Typography>
          Health
        </Typography>
      </Box>
      <Box sx={{
        display:"flex",
        gap:"1",
        flexWrap:"wrap",
        justifyContent:"center",
        gap:".5rem"
      }}>
        <CardItem image={heart}/>
        <CardItem image={liver}/>
        <CardItem image={cells}/>
        <CardItem image={brain}/>
      </Box>
    </div>
  )
}

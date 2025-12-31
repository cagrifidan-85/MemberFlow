import { Box, Typography } from '@mui/material'
import React from 'react'
import styles from '../NavLink/style.module.scss'

const NavLink=({header , desc}:{header :string ,desc:string}) =>{
  return (
    <Box className={styles.navLink} >
   <h3>{header}</h3>
   <Typography>{desc}</Typography>
   </Box>
  )
}

export default NavLink

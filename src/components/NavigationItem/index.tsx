import { Box } from '@mui/material'
import React from 'react'
import styles from '../NavigationItem/style.module.scss'
import NavLink from './NavLink'

const NavigationItem=({imagePath,header , desc}:{imagePath: string, header :string ,desc:string}) =>{
  return (
    <Box className={styles.navigationItem} >
   <img  alt="headerLogo" src={imagePath} loading="lazy"  />
   <NavLink header={header} desc={desc} />
   </Box>
  )
}

export default NavigationItem

import { Box, Typography } from "@mui/material"
import styles from '../footer/style.module.scss'
import { useTranslation } from "react-i18next";


export const Footer = () => {

  const { t } = useTranslation();


  return (
    <Box className={styles.footerContainer}>

      <Box className={styles.footerContainer__info}>
        <Typography fontWeight='600'>{t('company.name')}</Typography>
        <Typography>
         {t('footer.info')}
        </Typography>
      </Box>
      <Box className={styles.footerContainer__links}>
        <Typography fontWeight='600' > {t('navigation.menu.home')} </Typography>
        <Typography fontWeight='600'> {t('navigation.menu.communication')} </Typography>
        <Typography fontWeight='600'> {t('navigation.menu.about')} </Typography>
      </Box>
    </Box>
  )
}
export default Footer

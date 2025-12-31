import { Box } from "@mui/material";

import { NavigationBar } from "./navigationBar";
import styles from "./style.module.scss";
import { useState } from "react";
import React, { useEffect } from "react";
import image from "../../../pictures/image2.jpeg";
import image1 from "../../../pictures/download (1).jpeg";
import image2 from "../../../pictures/download (3).jpeg";
import image3 from "../../../pictures/download (4).jpeg";

import NavigationItem from "../../NavigationItem";
import Footer from "../footer";


export const Body = () => {
  const [scrollPosition, setScrollPosition] = useState(500)

  useEffect(() => {
    if (scrollPosition > 0) {
      setTimeout(() => window.scrollTo(0, scrollPosition), 5);

      setScrollPosition(0);
    }
  }, [scrollPosition]);


  return (
    <Box className={styles.containerBody} >

      <NavigationBar />
      <Box className={styles.containerBody__info}>
          <NavigationItem imagePath={image} header={'Biz Kimiz ?'} desc={'Uludağ Spor Kulübü ...'} />   
      </Box>

      <Box className={styles.containerBody__items}>
          <NavigationItem imagePath={image1} header={'Antrenman'} desc={'Takımımız haftalık düzenli antrenmanlarla formda kalıyor.'} />   
          <NavigationItem imagePath={image2} header={'Maç Anı'} desc={'Heyecan dolu karşılaşmalardan unutulmaz kareler.'} />   
          <NavigationItem imagePath={image3} header={'Taraftar Desteği'} desc={'Sadık taraftarlarımız her zaman yanımızda.'} />   
      </Box>

      <Footer />
    </Box>
  );
};
export default Body;

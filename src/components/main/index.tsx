import React, { useEffect } from "react";
import Header from "./header";
import Body from "./body";

import { Box, CircularProgress } from "@mui/material";
import styles from "./style.module.scss";

// import { useGetTodosQuery } from "../../apis/todos"



export const Main = () => {
  const lang = localStorage.getItem("currentLang");

  useEffect( ()=>{
    localStorage.setItem("currentLang", 'tr');

   fetch('/todos').then((res) => res.json()).then((res)=> console.log('dadas',res.data))

  },[])
  
 
  const handleChangeLang = (lang: string | null) => {
    if (lang) {
      localStorage.setItem("currentLang", lang);
      window.location.reload();
    }
  };

//  const {data, isLoading} =useGetTodosQuery()

//   console.log('data',isLoading, data)


  return (
    <Box className={styles.main}  >
      <Header currentLang={lang} onChangeLang={handleChangeLang} />
      {lang !== null ? (
        <>
  
          <Body />
         
        </>
      ) : (
        <Box className={styles.main__loader}>
          <CircularProgress />
        </Box>
      )}
    </Box>
  );
};

export default Main;

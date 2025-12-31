import React from "react";

import Box from "@mui/material/Box";
import styles from "../header/style.module.scss";
import { useTranslation } from "react-i18next";

interface HeaderProps {
  currentLang: string | null;
  onChangeLang: (val: string | null) => void;
}
export const Header: React.FC<HeaderProps> = ({
  onChangeLang,
  currentLang,
}) => {
  const { t } = useTranslation();

  return (
    <Box className={styles.header}>
      <Box
        style={{
          display: "flex",
          justifyContent: "flex-start",
          gap: 5,
          alignItems: "center",
        }}
      >
       {t('memberflow.header')}
      </Box>
      <Box onClick={() => onChangeLang(currentLang === "tr" ? "en" : "tr")}>
        {t("header.lang")}
      </Box>
    </Box>
  );
};
export default Header;

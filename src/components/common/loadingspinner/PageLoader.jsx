import React from "react";
import LoadingSpinner from "./LoadingSpinner";
import styles from "./PageLoader.module.css";
import { useTheme } from "../../../hooks/useTheme";

const PageLoader = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className={styles["page-loader-container"]}>
      <LoadingSpinner size={40} border={4} color={isDarkMode ? "white" : "var(--color-primary, #007bff)"} />
    </div>
  );
};

export default PageLoader;

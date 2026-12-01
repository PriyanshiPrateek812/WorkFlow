import { useMediaQuery } from "@mui/material";

export const useIsMobileView = () => useMediaQuery('(max-width: 599.9px)');
export const useIsTabletView = () => useMediaQuery('(min-width: 600px) and (max-width: 899.9px)');
export const useIsDesktopView = () => useMediaQuery('(min-width: 900px)');
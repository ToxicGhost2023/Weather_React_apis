import React, { useState } from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { IoIosArrowDown } from "react-icons/io";
import { TbSettings } from "react-icons/tb";

export default function WeatherMenu() {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuClick = (option) => {
    alert(`You clicked ${option}`);
    handleClose();
  };

  return (
    <div>
      <Button
        id="weather-menu-button"
        aria-controls={open ? "weather-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        variant="contained"
        style={{
          backgroundColor: "#333e4c",
          color: "#e0e0e0",
        }}
      >
        <span className="flex items-center gap-2">
          <TbSettings size={20} />
          <span>Units</span>
          <IoIosArrowDown size={16} />
        </span>
      </Button>
      <Menu
        id="weather-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "weather-menu-button",
        }}
      >
        <MenuItem onClick={() => handleMenuClick("Today")}>
          Today's Weather
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("5-days")}>
          5-Day Forecast
        </MenuItem>
        <MenuItem onClick={() => handleMenuClick("Radar")}>Radar Map</MenuItem>
        <MenuItem onClick={() => handleMenuClick("Settings")}>
          Settings
        </MenuItem>
      </Menu>
    </div>
  );
}

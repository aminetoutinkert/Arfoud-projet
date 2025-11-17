import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, reset } from '../features/auth/authSlice';
import { FaFeatherAlt } from 'react-icons/fa'; // Import a logo icon

import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    IconButton,
    Menu,
    MenuItem,
    useMediaQuery,
    useTheme
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu'; // MUI Menu Icon

function Navbar() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const { client } = useSelector((state) => state.auth);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const handleMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const onLogout = () => {
        dispatch(logout());
        dispatch(reset());
        navigate('/');
        handleClose(); // Close menu on logout
    };

    const navLinks = client ? (
        <>
            <Button color="inherit" component={Link} to="/dashboard">
                Tableau de Bord
            </Button>
            <Button color="inherit" onClick={onLogout}>
                Se Déconnecter
            </Button>
        </>
    ) : (
        <>
            <Button color="inherit" component={Link} to="/login">
                Se Connecter
            </Button>
            <Button color="inherit" component={Link} to="/register">
                S'Inscrire
            </Button>
        </>
    );

    const mobileMenu = (
        <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            open={open}
            onClose={handleClose}
        >
            {client ? (
                <>
                    <MenuItem onClick={handleClose} component={Link} to="/dashboard">Tableau de Bord</MenuItem>
                    <MenuItem onClick={onLogout}>Se Déconnecter</MenuItem>
                </>
            ) : (
                <>
                    <MenuItem onClick={handleClose} component={Link} to="/login">Se Connecter</MenuItem>
                    <MenuItem onClick={handleClose} component={Link} to="/register">S'Inscrire</MenuItem>
                </>
            )}
        </Menu>
    );

    return (
        <AppBar position="static" sx={{ backgroundColor: '#192a56' }}>
            <Toolbar>
                <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center' }}>
                    <FaFeatherAlt style={{ marginRight: '8px' }} /> ARFOUD
                </Typography>

                {isMobile ? (
                    <Box>
                        <IconButton
                            size="large"
                            edge="end"
                            color="inherit"
                            aria-label="menu"
                            onClick={handleMenu}
                        >
                            <MenuIcon />
                        </IconButton>
                        {mobileMenu}
                    </Box>
                ) : (
                    <Box sx={{ display: 'flex' }}>
                        {navLinks}
                    </Box>
                )}
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;

import { Button, Dropdown, Navbar } from "react-bootstrap";
import { useState } from "react";
import { useLayout } from "../../../hooks/useLayout";
import { NAVBAR_HEIGHT } from "../../../shared/constants";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../../features/auth/auth.slice";

const Header = () => {

    const {  setShowMobileMenu, sidebarCollapsed, toggleSidebar } = useLayout();
    // Navbar user menu
    const [showUserMenu, setShowUserMenu] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const handleLogout = () => {
      
        dispatch(logout());
        navigate("/login");
    }

    return (
        <>
      {/* NAVBAR SUPERIOR */}
      <Navbar
        bg="dark"
        variant="dark"
        fixed="top"
        className="px-3 d-flex justify-content-between"
        style={{ height: NAVBAR_HEIGHT }}
      >
        {/* IZQUIERDA: BOTÓN COLAPSAR SIDEBAR */}
        <div className="d-flex align-items-center gap-2">
          {/* BOTÓN MÓVIL */}
          <Button
            variant="outline-light"
            className="d-md-none"
            onClick={() => setShowMobileMenu(true)}
          >
            <i className="fas fa-bars" />
          </Button>

          {/* BOTÓN COLAPSAR PC */}
          <Button
            variant="outline-light"
            className="d-none d-md-block"
            onClick={() => toggleSidebar()}
          >
            {sidebarCollapsed ? "»" : "«"}
          </Button>
        </div>

        {/* CENTRO: TITULO */}
        <Navbar.Brand className="mx-auto fw-bold fs-5">My App</Navbar.Brand>

        {/* DERECHA: ENGRAJE + IMAGEN REDONDA */}
        <div className="d-flex align-items-center gap-3">
          {/* MENÚ ENGRANAJE */}
          <Dropdown
            align="end"
            show={showUserMenu}
            onToggle={() => setShowUserMenu(!showUserMenu)}
          >
            <Dropdown.Toggle
              variant="dark"
              id="dropdown-user"
              className="border-0 d-flex align-items-center"
            >
              <i className="fa-solid fa-gear fs-5"></i>
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item>Perfil</Dropdown.Item>
              <Dropdown.Item>Ajustes</Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleLogout}>Cerrar sesión</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          {/* IMAGEN REDONDA */}
          <img
            src="https://rukminim2.flixcart.com/image/480/640/l2dmky80/poster/o/r/t/small-poster-comics-superman-superman-logo-sl267-wall-poster-original-imagdqezzhpaqfec.jpeg?q=90"
            alt="User"
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid white",
            }}
          />
        </div>
      </Navbar>
        </>
    );
}

export default Header;
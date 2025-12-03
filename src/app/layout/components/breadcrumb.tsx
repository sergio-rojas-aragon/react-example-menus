import type { JSX } from "react";



export default function BreadcrumbWrapper(): JSX.Element{

    return (
        <>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb align-items-center">
            <li className="breadcrumb-item">
              <a
                href="#"
                className="text-decoration-none d-flex align-items-center"
              >
                <i className="fa-solid fa-house me-1"></i>
              </a>
            </li>

            <li className="breadcrumb-item">
              <a href="#">Configuración</a>
            </li>

            <li className="breadcrumb-item active" aria-current="page">
              Sub Item 1
            </li>
          </ol>
        </nav>
        </>
    );
}

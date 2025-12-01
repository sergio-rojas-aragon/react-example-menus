import { Button, FormControl, FormLabel, TextField} from '@mui/material'
import { useEffect, useState } from 'react';
import { authService } from '../../api/auth.service';
import { useDispatch, useSelector } from 'react-redux';
import { authThunk } from '../auth/authThunks';
import type { LoginCredentials } from '../auth/auth.model';
import { useAppDispatch } from '../../hooks/useDispatch';
import type { RootState } from '../../store/store';
import { useNavigate } from 'react-router-dom';


export default function InicioPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [ errors, setErrors] = useState({ email: "", password: "" })

    const dispatch = useAppDispatch();

    const navigate = useNavigate();

    // para llamar los datos
    const loginData = useSelector((state : RootState) => state.auth.loginResponse);



    const validate = () => {
        let valid = true;
        const newErrors = { email: "", password: "" };

        // if (!email) {
        // newErrors.email = "El email es obligatorio";
        // valid = false;
        // } else if (!/\S+@\S+\.\S+/.test(email)) {
        // newErrors.email = "Email inválido";
        // valid = false;
        // }

        // if (!password) {
        // newErrors.password = "La contraseña es obligatoria";
        // valid = false;
        // }

        setErrors(newErrors);
        return valid;
    };


    useEffect(() => {
        console.log("login data", loginData?.usrToken);
    }, [])
    


    const handleSubmit = async (e: React.FormEvent) => {
        // const locura = 5 / 0;
        // console.log("locura", locura);
        e.preventDefault();
        if(!validate()) return;
        try {
            console.log("llego aca");

            const credentials : LoginCredentials = { email, password};

            //const resultado = async () => {
                const result = await dispatch(authThunk(credentials));

                if(authThunk.fulfilled.match(result)){
                    const payload = result.payload;
                    console.log("Login OK:", payload);


                    console.log("login data", loginData?.usrToken);

                    navigate("/redirigiendo");
                }
           // }

            
            // const result = await dispatch(authThunk(credentials));

            // // const data = await authService.login(email, password);
            
            // //console.log("resultado final pagina", result)
            // console.log(authThunk.fulfilled.match(result))

            // const loginData = useSelector((state : RootState) => state.auth.loginResponse);
            
            // console.log(loginData?.token);

        } catch (error) {
            
        }
    };

  return (

    <div className="container m-5">

        <div className="col-md-12 border-0 shadow rounded p-3 ">

            <h1>Bienvenido</h1>
            <p>Esta es la página de bienvenida de tu proyecto.</p>
        </div>

        <div className='col-md-6 mt-5 mx-auto shadow rounded p-3 '>
            <h3>Login</h3>
            <form onSubmit={handleSubmit}>
            <div className='mb-3'>
                <FormControl fullWidth>
                    <TextField id="email" label="Email" variant='standard' fullWidth
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </FormControl>
            </div>
            <div className='mb-3'>
                <FormControl fullWidth>
                    <TextField 
                        id="password" 
                        label="Password" 
                        variant='standard' 
                        type='password' 
                        fullWidth
                        onChange={(e) => setEmail(e.target.value)}
                        error={Boolean(errors.password)}
                        helperText={errors.password}
                        />
                </FormControl> 
            </div>
            <div className='mb-3'>
                <Button variant="contained" color='primary' fullWidth type='submit'>Iniciar Sesion</Button>     
            </div>
            </form>
        </div>
    </div>
  );
}
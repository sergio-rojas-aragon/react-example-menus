import { Button, FormControl, FormLabel, TextField} from '@mui/material'
import { useEffect, useState } from 'react';
import { authService } from '../api/auth.service';
import { useDispatch, useSelector } from 'react-redux';
import { authThunk } from '../../../features/auth/auth.thunks';
import type { LoginCredentials } from '../../../features/auth/auth.model';
import { useAppDispatch } from '../../../hooks/useDispatch';
import type { RootState } from '../../../app/store/store';
import { useNavigate } from 'react-router-dom';


export default function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [ errors, setErrors] = useState({ email: "", password: "" })

    const dispatch = useAppDispatch();

    const navigate = useNavigate();

    // para llamar los datos
    const loginData = useSelector(
      (state: RootState) => state.auth.loginResponse
    );

    const validate = () => {
      let valid = true;
      const newErrors = { email: "", password: "" };

      setErrors(newErrors);
      return valid;
    };

    useEffect(() => {
      console.log("login data", loginData?.usrToken);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
      // const locura = 5 / 0;
      // console.log("locura", locura);
      e.preventDefault();
      if (!validate()) return;
      try {
        console.log("llego aca");

        const credentials: LoginCredentials = { email, password };

        //const resultado = async () => {
        const result = await dispatch(authThunk(credentials));

        if (authThunk.fulfilled.match(result)) {
          const payload = result.payload;
          console.log("Login OK:", payload);

          console.log("login data", loginData?.usrToken);

          navigate("/welcome");
        }
      } catch (error) {}
    };

  return (

    <div className="container m-5">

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
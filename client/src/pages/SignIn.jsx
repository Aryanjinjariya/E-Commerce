import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import MuiCard from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import CssBaseline from '@mui/material/CssBaseline'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormLabel from '@mui/material/FormLabel'
import Stack from '@mui/material/Stack'
import { styled } from '@mui/material/styles'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import axios from 'axios'
import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import {
	FacebookIcon,
	GoogleIcon,
	SitemarkIcon
} from '../components/CustomIcons.jsx'

const Card = styled(MuiCard)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	alignSelf: 'center',
	width: '100%',
	padding: theme.spacing(4),
	gap: theme.spacing(2),
	margin: 'auto',
	boxShadow:
		'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
	[theme.breakpoints.up('sm')]: {
		width: '450px'
	}
}))

const SignInContainer = styled(Stack)(({ theme }) => ({
	minHeight: '100vh',
	padding: theme.spacing(3),
	background: 'linear-gradient(to right, #eef2f3, #8e9eab)',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center'
}))

export default function SignIn() {
	const navigate = useNavigate()

	const [form, setForm] = useState({
		email: '',
		password: ''
	})

	const [errors, setErrors] = useState({
		email: '',
		password: ''
	})

	const handleChange = e => {
		setForm({ ...form, [e.target.name]: e.target.value })
		setErrors({ ...errors, [e.target.name]: '' })
	}

	const validate = () => {
		let valid = true
		const newErrors = {}

		if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) {
			newErrors.email = 'Enter a valid email'
			valid = false
		}

		if (!form.password || form.password.length < 6) {
			newErrors.password = 'Password must be 6+ characters'
			valid = false
		}

		setErrors(newErrors)
		return valid
	}

	const handleSubmit = async e => {
		e.preventDefault()
		if (!validate()) return

		try {
			const res = await axios.post('http://localhost:5500/api/auth', {
				email: form.email,
				password: form.password
			})

			localStorage.setItem('token', res.data.token)
			alert('Login Successful!')
			navigate('/') // redirect to homepage or dashboard
		} catch (err) {
			console.log('LOGIN ERROR:', err.response?.data) // 🔥 see real error
			alert(err.response?.data?.msg || 'Login failed')
		}
	}

	return (
		<div>
			<CssBaseline />
			<SignInContainer>
				<Card variant='outlined'>
					<SitemarkIcon />
					<Typography
						component='h1'
						variant='h4'
						sx={{ textAlign: 'center', fontWeight: 600 }}
					>
						Sign In
					</Typography>

					<Box
						component='form'
						onSubmit={handleSubmit}
						sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
					>
						{/* Email */}
						<FormControl>
							<FormLabel htmlFor='email'>Email</FormLabel>
							<TextField
								name='email'
								id='email'
								fullWidth
								placeholder='you@email.com'
								value={form.email}
								onChange={handleChange}
								error={!!errors.email}
								helperText={errors.email}
							/>
						</FormControl>

						{/* Password */}
						<FormControl>
							<FormLabel htmlFor='password'>Password</FormLabel>
							<TextField
								name='password'
								type='password'
								id='password'
								fullWidth
								placeholder='••••••'
								value={form.password}
								onChange={handleChange}
								error={!!errors.password}
								helperText={errors.password}
							/>
						</FormControl>

						<FormControlLabel
							control={<Checkbox color='primary' />}
							label='Remember me'
						/>

						<Button type='submit' variant='contained' fullWidth>
							Sign In
						</Button>
					</Box>

					<Divider>or</Divider>

					<Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
						<Button fullWidth variant='outlined' startIcon={<GoogleIcon />}>
							Sign in with Google
						</Button>

						<Button fullWidth variant='outlined' startIcon={<FacebookIcon />}>
							Sign in with Facebook
						</Button>

						<Typography sx={{ textAlign: 'center' }}>
							Don’t have an account?{' '}
							<RouterLink
								to='/signup'
								style={{ textDecoration: 'underline', color: '#1976d2' }}
							>
								Sign Up
							</RouterLink>
						</Typography>
					</Box>
				</Card>
			</SignInContainer>
		</div>
	)
}

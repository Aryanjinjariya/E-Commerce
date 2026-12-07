import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import MuiCard from '@mui/material/Card'
import Checkbox from '@mui/material/Checkbox'
import CssBaseline from '@mui/material/CssBaseline'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormLabel from '@mui/material/FormLabel'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import { styled } from '@mui/material/styles'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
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

const SignUpContainer = styled(Stack)(({ theme }) => ({
	minHeight: '100vh',
	padding: theme.spacing(3),
	background: 'linear-gradient(to right, #eef2f3, #8e9eab)',
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center'
}))

export default function SignUp({ isAuthenticated }) {
	// ✅ FIX: useNavigate MUST be here inside component
	const navigate = useNavigate()

	const [form, setForm] = useState({
		name: '',
		email: '',
		password: ''
	})

	const [errors, setErrors] = useState({
		name: '',
		email: '',
		password: ''
	})

	const handleChange = e => {
		setForm({ ...form, [e.target.name]: e.target.value })
		setErrors({ ...errors, [e.target.name]: '' })
	}

	const validate = () => {
		let valid = true
		let newErrors = {}

		if (!form.name.trim()) {
			newErrors.name = 'Name is required'
			valid = false
		}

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

	if (isAuthenticated) {
		return <Navigate to='/' />
	}

	const handleSubmit = async event => {
		event.preventDefault()

		if (!validate()) return

		try {
			const res = await fetch('http://localhost:5500/api/users', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(form)
			})

			const data = await res.json()

			if (!res.ok) {
				alert(data.errors[0].msg)
				return
			}

			localStorage.setItem('token', data.token)

			alert('Signup Successful!')
			navigate('/')
		} catch (err) {
			console.error('Signup error:', err)
		}
	}

	return (
		<div>
			<CssBaseline />
			<SignUpContainer>
				<Card variant='outlined'>
					<SitemarkIcon />

					<Typography
						component='h1'
						variant='h4'
						sx={{ textAlign: 'center', fontWeight: 600 }}
					>
						Sign up
					</Typography>

					<Box
						component='form'
						onSubmit={handleSubmit}
						sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
					>
						<FormControl>
							<FormLabel htmlFor='name'>Full Name</FormLabel>
							<TextField
								name='name'
								id='name'
								fullWidth
								placeholder='Jon Snow'
								value={form.name}
								onChange={handleChange}
								error={!!errors.name}
								helperText={errors.name}
							/>
						</FormControl>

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
							label='I want to receive updates via email.'
						/>

						<Button type='submit' variant='contained' fullWidth>
							Sign Up
						</Button>
					</Box>

					<Divider>or</Divider>

					<Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
						<Button fullWidth variant='outlined' startIcon={<GoogleIcon />}>
							Sign up with Google
						</Button>

						<Button fullWidth variant='outlined' startIcon={<FacebookIcon />}>
							Sign up with Facebook
						</Button>

						<Typography sx={{ textAlign: 'center' }}>
							Already have an account?{' '}
							<Link href='/signin' underline='hover'>
								Sign in
							</Link>
						</Typography>
					</Box>
				</Card>
			</SignUpContainer>
		</div>
	)
}

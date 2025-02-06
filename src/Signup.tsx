import './Signup.css'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { TextField } from '@mui/material'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

interface FormData {
  firstName: string
  lastName: string
  password: string
  email: string
}

const schema = z.object({
  firstName: z.string().min(1, { message: 'First Name is required' }),
  email: z
    .string()
    .min(1, { message: 'Email is required' })
    .email('Email is invalid'),
  password: z.string().min(10, 'Password should have at least 10 characters'),
})

export default function Signup() {
  const {
    handleSubmit,
    control,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<FormData>({
    criteriaMode: 'all',
    resolver: zodResolver(schema),
  })

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    await fakeApiCall(1000)

    fetch('/signup', {
      method: 'post',
      body: JSON.stringify(data),
    })
  }

  const fakeApiCall = (timeout: number) =>
    new Promise((resolve) => {
      setTimeout(resolve, timeout)
    })

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="form-container">
        <div>
          <Controller
            name="firstName"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <TextField
                style={{ marginBottom: 10 }}
                label="First name"
                variant="outlined"
                {...field}
              />
            )}
          />
          {Object.values(errors?.firstName?.types || {})?.map((error) => (
            <p className="error">{error}</p>
          ))}
        </div>

        <div>
          <Controller
            name="lastName"
            control={control}
            rules={{ required: false }}
            render={({ field }) => (
              <TextField
                style={{ marginBottom: 10 }}
                label="Last name"
                variant="outlined"
                {...field}
              />
            )}
          />
        </div>

        <div>
          <Controller
            name="email"
            control={control}
            rules={{
              required: true,
              pattern: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
            }}
            render={({ field }) => (
              <TextField
                style={{ marginBottom: 10 }}
                label="Email"
                variant="outlined"
                {...field}
              />
            )}
          />

          {Object.values(errors?.email?.types || {})?.map((error) => (
            <p className="error">{error}</p>
          ))}
        </div>

        <div>
          <Controller
            name="password"
            control={control}
            rules={{ required: true, minLength: 10 }}
            render={({ field }) => (
              <TextField
                style={{ marginBottom: 10 }}
                label="Password"
                variant="outlined"
                {...field}
              />
            )}
          />

          {Object.values(errors?.password?.types || {})?.map((error) => (
            <p className="error">{error}</p>
          ))}
        </div>
      </div>
      <button type="submit" disabled={!isDirty || isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Signup'}
      </button>
    </form>
  )
}

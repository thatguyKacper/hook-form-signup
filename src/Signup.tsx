import './Signup.css'
import { Controller, SubmitHandler, useForm } from 'react-hook-form'
import { TextField } from '@mui/material'

interface FormData {
  firstName: string
  lastName: string
  password: string
  email: string
}

export default function Signup() {
  const {
    handleSubmit,
    control,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<FormData>()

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

          {errors.firstName?.type === 'required' && (
            <p className="error">First Name is required</p>
          )}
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

          {errors.email?.type === 'required' && (
            <p className="error">Email is required</p>
          )}

          {errors.email?.type === 'pattern' && (
            <p className="error">Email is invalid</p>
          )}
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

          {errors.password?.type === 'required' && (
            <p className="error">Password is required</p>
          )}

          {errors.password?.type === 'minLength' && (
            <p className="error">Password should have atleast 10 characters</p>
          )}
        </div>
      </div>
      <button type="submit" disabled={!isDirty || isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Signup'}
      </button>
    </form>
  )
}

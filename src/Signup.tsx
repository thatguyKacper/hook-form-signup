import './Signup.css'
import { useForm, SubmitHandler } from 'react-hook-form'

interface FormData {
  firstName: string
  lastName: string
  password: string
  email: string
}

export default function Signup() {
  const {
    register,
    handleSubmit,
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
          <input
            {...register('firstName', { required: true })}
            placeholder="First name"
          />

          {errors.firstName?.type === 'required' && (
            <p className="error">First Name is required</p>
          )}
        </div>

        <div>
          <input {...register('lastName')} placeholder="Last name" />
        </div>

        <div>
          <input
            {...register('email', {
              required: true,

              pattern: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
            })}
            placeholder="Email"
          />

          {errors.email?.type === 'required' && (
            <p className="error">Email is required</p>
          )}

          {errors.email?.type === 'pattern' && (
            <p className="error">Email is invalid</p>
          )}
        </div>

        <div>
          <input
            {...register('password', {
              required: true,

              minLength: 10,
            })}
            placeholder="Password"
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

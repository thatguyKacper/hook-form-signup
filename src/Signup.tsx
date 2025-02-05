import './Signup.css'

export default function Signup() {
  return (
    <form>
      <div className="form-container">
        <div>
          <input placeholder="First name" />
        </div>

        <div>
          <input placeholder="Last name" />
        </div>

        <div>
          <input placeholder="Email" />
        </div>

        <div>
          <input placeholder="Password" />
        </div>
      </div>

      <button type="submit">Signup</button>
    </form>
  )
}

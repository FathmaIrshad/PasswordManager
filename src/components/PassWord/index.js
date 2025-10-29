import './index.css'

const PassWord = props => {
  const {eachPwd, deletePwd, shwPwd} = props
  const {id, website, username, pwd} = eachPwd
  const colorPalette = ['#59e0b', '#10b981', '#f97316', '#14b8a6', '#b91c1c']
  const colorApplied = Math.floor(Math.random() * (colorPalette.length - 1))
  const initialStyle = {
    backgroundColor: colorPalette[colorApplied],
    padding: '30px',
    height: '90px',
    width: '90px',
    paddingBottom: '10px',
    borderRadius: '30px',
  }
  const onDeletePassword = () => {
    deletePwd(id)
  }
  return (
    <>
      <li className="pwd-bg">
        <div style={initialStyle}>{website[0].toUpperCase()}</div>
        <div>
          <p>{website}</p>
          <p>{username}</p>
          {shwPwd === false ? (
            <p>
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                alt="stars"
                height="20px"
                width="100px"
              />
            </p>
          ) : (
            <p>{pwd}</p>
          )}
        </div>
        <button type="button" className="w-75 h-25" onClick={onDeletePassword} data-testid="delete">
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
            alt="delete"
            height="30px"
            width="30px"
          />
        </button>
      </li>
    </>
  )
}

export default PassWord

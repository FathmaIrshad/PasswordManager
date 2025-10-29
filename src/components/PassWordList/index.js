import './index.css'
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import PassWord from '../PassWord/index'

class PassWordList extends Component {
  state = {
    pwdList: [],
    website: '',
    username: '',
    pwd: '',
    searchInput: '',
    shwPwd: false,
  }

  onAddPassword = event => {
    event.preventDefault()
    const {website, username, pwd} = this.state

    if (website!=='' && username!=='' && pwd!==''){
      const newPwdEntry = {
        id: uuidv4(),
        website,
        username,
        pwd,
      }
      this.setState(prevState => ({
        pwdList: [...prevState.pwdList, newPwdEntry],
        website: '',
        username: '',
        pwd: '',
      }))
    }
  }
  onChangeWebsite = event => {
    this.setState({website: event.target.value})
  }
  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }
  onChangePwd = event => {
    this.setState({pwd: event.target.value})
  }
  onChangeSearchInput = event => {
    if (event.target.value!==''){
    this.setState({searchInput: event.target.value})
    }
  }
  onChangeShowPwd = event => {
    if (event.target.checked) {
      this.setState({shwPwd: true})
    } else {
      this.setState({shwPwd: false})
    }
  }
  deletePwd = id => {
    const {pwdList} = this.state
    const filteredPwdList = pwdList.filter(eachPwd => eachPwd.id !== id)
    this.setState({pwdList: filteredPwdList})
  }
  render() {
    const {website, username, pwd, pwdList, searchInput, shwPwd} = this.state
    const searchResults = pwdList.filter(eachPwd => {
      return eachPwd.website.toLowerCase().includes(searchInput.toLowerCase())
    })

    return (
      <div className="passwordmanager-bg">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          height="100px"
          width="300px"
        />
        <br />
        <div className="form-container-bg d-flex">
          <form className="form-bg" onSubmit={this.onAddPassword}>
            <h3>Add New Password</h3>
            <br />
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
                height="30px"
                width="30px"
              />
              <input
                placeholder="Enter Website"
                value={website}
                onChange={this.onChangeWebsite}
              />
            </div>
            <br />
            <br />
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
                height="30px"
                width="30px"
              />
              <input
                placeholder="Enter Username"
                value={username}
                onChange={this.onChangeUsername}
              />
            </div>
            <br />
            <br />
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
                height="30px"
                width="30px"
              />
              <input
                placeholder="Enter Password"
                type="password"
                value={pwd}
                onChange={this.onChangePwd}
              />
            </div>
            <br />
            <br />
            <button type="submit" className="btn btn-primary ">
              Add
            </button>
          </form>
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
            alt="password manager"
            height="300px"
            width="300px"
          />
        </div>

        <br />

        <div className="password-container-bg">
          <div className="passwords-container">
            <h4>Your Passwords&nbsp;&nbsp;&nbsp;&nbsp;</h4>
            <p className="span-style">{pwdList.length}</p>
            <div className="input-container search-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
                height="30px"
                width="30px"
              />
              <input
                type="search"
                placeholder="Search"
                className="search-box"
                onChange={this.onChangeSearchInput}
                value={searchInput}
              />
            </div>
          </div>
          <hr />
          <div className="show-pwd">
            <input
              type="checkbox"
              id="shwPwd"
              name="shwPwd"
              checked={shwPwd}
              onChange={this.onChangeShowPwd}
            />
            <label htmlFor="shwPwd"> Show Passwords</label>
          </div>
          <br />

          {searchResults.length === 0 && (
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
              alt="no passwords"
              height="220px"
              width="220px"
              className="mx-auto text-center"
            />
          )}
          {searchResults.length === 0 && <p>No Passwords</p>}
          {searchResults.length !== 0 && (
            <ul className="ul-styling">
              {searchResults.map(eachPwd => (
                <PassWord
                  key={eachPwd.id}
                  eachPwd={eachPwd}
                  deletePwd={this.deletePwd}
                  shwPwd={shwPwd}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default PassWordList

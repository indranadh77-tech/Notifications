const Notification = props => {
  //  Write your code here.
  const {className, iconUrl, children} = props

  return (
    <div className={`notification-card ${className}`}>
      <img src={iconUrl} className='icon' alt='notification icon' />
      <p className='message'>{children}</p>
    </div>
  )
}

const element = (
  //  Write your code here.
  <div className='notifications-list-container'>
    <h1 className='heading'>Notifications</h1>
    <div className='notifications-container'>
      <Notification
        className='info-bg'
        iconUrl='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
        children='Information Message'
      />
      <Notification
        className='success-bg'
        iconUrl='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
        children='Success Message'
      />
      <Notification
        className='warning-bg'
        iconUrl='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
        children='Warning Message'
      />
      <Notification
        className='error-bg'
        iconUrl='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
        children='Error Message'
      />
    </div>
  </div>
)
ReactDOM.render(element, document.getElementById('root'))

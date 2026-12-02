import { useEffect, useRef, useState } from 'react'
import { api } from '../api/client'
import { useAuth } from '../auth/AuthContext'
import { nameError } from '../auth/validation'
import Avatar from '../components/Avatar'
import AvatarCropper from '../components/AvatarCropper'
import { Field } from '../components/FormField'
import './profile.css'

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_ORIGINAL_MB = 15 // only the cropped square is uploaded, so originals can be big

function errorMessage(err, field) {
  return err.fieldErrors?.[field] || (err.status ? err.message : 'Could not reach ReadEasy. Please try again.')
}

function Profile() {
  const { user, updateUser } = useAuth()
  const fileInput = useRef(null)

  // Photo
  const [cropSrc, setCropSrc] = useState(null) // object URL of the file being cropped
  const [photoBusy, setPhotoBusy] = useState(false)
  const [photoError, setPhotoError] = useState('')
  const [photoNotice, setPhotoNotice] = useState('')

  // Name
  const [name, setName] = useState(user.name)
  const [nameErr, setNameErr] = useState('')
  const [nameBusy, setNameBusy] = useState(false)
  const [nameNotice, setNameNotice] = useState('')

  // Free the object URL when the cropper closes.
  useEffect(() => () => { if (cropSrc) URL.revokeObjectURL(cropSrc) }, [cropSrc])

  function handleFileChosen(e) {
    const file = e.target.files?.[0]
    e.target.value = '' // allow choosing the same file again later
    setPhotoError('')
    setPhotoNotice('')
    if (!file) return
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setPhotoError('Use a JPEG, PNG, or WebP image.')
      return
    }
    if (file.size > MAX_ORIGINAL_MB * 1024 * 1024) {
      setPhotoError(`That image is too large (max ${MAX_ORIGINAL_MB} MB).`)
      return
    }
    setCropSrc(URL.createObjectURL(file))
  }

  async function handleCropSave(blob) {
    setPhotoBusy(true)
    try {
      const form = new FormData()
      form.append('avatar', blob, 'avatar.png')
      const data = await api.upload('/users/me/avatar', form)
      updateUser(data.user)
      setCropSrc(null)
      setPhotoNotice('Profile picture updated.')
    } catch (err) {
      setCropSrc(null)
      setPhotoError(errorMessage(err, 'avatar'))
    } finally {
      setPhotoBusy(false)
    }
  }

  async function handleRemove() {
    setPhotoBusy(true)
    setPhotoError('')
    setPhotoNotice('')
    try {
      const data = await api.delete('/users/me/avatar')
      updateUser(data.user)
      setPhotoNotice('Profile picture removed.')
    } catch (err) {
      setPhotoError(errorMessage(err, 'avatar'))
    } finally {
      setPhotoBusy(false)
    }
  }

  async function handleNameSubmit(e) {
    e.preventDefault()
    setNameNotice('')
    const err = nameError(name)
    setNameErr(err || '')
    if (err) return

    setNameBusy(true)
    try {
      const data = await api.patch('/users/me', { name: name.trim() })
      updateUser(data.user)
      setName(data.user.name)
      setNameNotice('Name saved.')
    } catch (err) {
      setNameErr(errorMessage(err, 'name'))
    } finally {
      setNameBusy(false)
    }
  }

  const nameChanged = name.trim().split(/\s+/).join(' ') !== user.name

  return (
    <section className="section">
      <div className="container profile">
        <div className="section__head">
          <span className="eyebrow">Your account</span>
          <h2>Profile</h2>
        </div>

        <div className="profile__card">
          <h3>Profile picture</h3>
          <div className="profile__photo">
            <Avatar user={user} size={120} />
            <div className="profile__photo-actions">
              <input
                ref={fileInput}
                type="file"
                accept={ACCEPTED_TYPES.join(',')}
                onChange={handleFileChosen}
                hidden
              />
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => fileInput.current.click()}
                disabled={photoBusy}
              >
                {user.avatar_url ? 'Change photo' : 'Upload photo'}
              </button>
              {user.avatar_url && (
                <button type="button" className="btn btn--outline" onClick={handleRemove} disabled={photoBusy}>
                  Remove
                </button>
              )}
              <p className="profile__hint">JPEG, PNG, or WebP. You&apos;ll be able to crop it.</p>
            </div>
          </div>
          {photoError && <p className="profile__error" role="alert">{photoError}</p>}
          {photoNotice && <p className="profile__notice" role="status">{photoNotice}</p>}
        </div>

        <form className="profile__card" onSubmit={handleNameSubmit} noValidate>
          <h3>Details</h3>
          <Field id="name" label="Full name" error={nameErr}>
            {(a) => (
              <input
                {...a}
                type="text"
                autoComplete="name"
                maxLength={100}
                value={name}
                onChange={(e) => { setName(e.target.value); setNameNotice('') }}
              />
            )}
          </Field>
          <div className="profile__readonly">
            <span>Email</span>
            <p>{user.email}</p>
          </div>
          <div className="profile__form-actions">
            <button type="submit" className="btn btn--primary" disabled={nameBusy || !nameChanged}>
              {nameBusy ? 'Saving…' : 'Save'}
            </button>
            {nameNotice && <span className="profile__notice" role="status">{nameNotice}</span>}
          </div>
        </form>
      </div>

      {cropSrc && (
        <AvatarCropper
          imageSrc={cropSrc}
          saving={photoBusy}
          onSave={handleCropSave}
          onCancel={() => setCropSrc(null)}
        />
      )}
    </section>
  )
}

export default Profile

import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAppDispatch } from '../../store/hooks'
import { addPost } from '../../store/slices/postsSlice'
import type { Post, MediaItem } from '../../store/slices/postsSlice'
import { useUser } from '../../hooks'
import {
  getFilterCSS,
  getAdjustmentsCSS,
  rotateImage,
  applyAllEdits,
  type ImageEditState,
  defaultEditState,
} from '../../utils/imageEditor'
import {
  BackArrowIcon,
  CloseIcon,
  ExplurgeInIcon,
  ExplurgeInOverlayIcon,
  TravelingToIcon,
  CalendarIcon,
  TagPeopleIcon,
  ArrowRightIcon,
} from '../../assets/svg'
import './index.css'

interface MediaEditState {
  [key: number]: ImageEditState
}

const CreatePage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const { user } = useUser()
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [editedPreviews, setEditedPreviews] = useState<string[]>([])
  const [originalPreviews, setOriginalPreviews] = useState<string[]>([]) // Store original images for rotation
  const [isDragging, setIsDragging] = useState(false)
  const [currentStep, setCurrentStep] = useState<'select' | 'crop' | 'filters' | 'details'>(
    'select'
  )
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0)
  const [caption, setCaption] = useState('')
  const [activeFilterTab, setActiveFilterTab] = useState<'filters' | 'adjustments'>('filters')
  const [editStates, setEditStates] = useState<MediaEditState>({})
  const [scale, setScale] = useState(1)
  const [aspectRatio, setAspectRatio] = useState<'free' | '1:1' | '4:5' | '16:9'>('free')
  const [selectedLocation, setSelectedLocation] = useState<any>(null)
  const [selectedDestination, setSelectedDestination] = useState<any>(null)
  const [selectedBucketListItem, setSelectedBucketListItem] = useState<any>(null)
  const [selectedUsers, setSelectedUsers] = useState<any[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Handle data coming back from option pages
  useEffect(() => {
    const state = location.state as any
    if (state) {
      // Restore step if it was preserved
      if (state.preservedStep) {
        setCurrentStep(state.preservedStep)
      }
      
      // Restore selected options - merge with existing to preserve all selections
      if (state.selectedLocation !== undefined) {
        setSelectedLocation(state.selectedLocation)
      }
      if (state.selectedDestination !== undefined) {
        setSelectedDestination(state.selectedDestination)
      }
      if (state.selectedBucketListItem !== undefined) {
        setSelectedBucketListItem(state.selectedBucketListItem)
      }
      if (state.selectedUsers !== undefined) {
        setSelectedUsers(state.selectedUsers)
      }
      // Clear the state to prevent re-processing
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  // Initialize edit state for current media
  useEffect(() => {
    if (currentMediaIndex >= 0 && !editStates[currentMediaIndex]) {
      setEditStates(prev => ({
        ...prev,
        [currentMediaIndex]: { ...defaultEditState },
      }))
    }
  }, [currentMediaIndex, editStates])

  const currentEditState = editStates[currentMediaIndex] || defaultEditState

  const handleFileSelect = (files: FileList | null) => {
    if (!files || files.length === 0) return

    const fileArray = Array.from(files)
    setSelectedFiles(fileArray)

    // Create previews
    const previewPromises = fileArray.map(file => {
      return new Promise<string>(resolve => {
        const reader = new FileReader()
        reader.onload = e => resolve(e.target?.result as string)
        reader.readAsDataURL(file)
      })
    })

    Promise.all(previewPromises).then(previewUrls => {
      setPreviews(previewUrls)
      setOriginalPreviews([...previewUrls]) // Store original images
      setEditedPreviews([...previewUrls])
      setCurrentStep('crop')
      setCurrentMediaIndex(0)
      // Initialize edit states for all media
      const newEditStates: MediaEditState = {}
      previewUrls.forEach((_, index) => {
        newEditStates[index] = { ...defaultEditState }
      })
      setEditStates(newEditStates)
    })
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileSelect(e.dataTransfer.files)
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files)
  }

  const handleSelectFromComputer = () => {
    fileInputRef.current?.click()
  }

  const handleRotate = async () => {
    if (!currentPreview || isVideo) return

    const newRotation = (currentEditState.rotation + 90) % 360
    const updatedState = {
      ...currentEditState,
      rotation: newRotation,
    }

    setEditStates(prev => ({
      ...prev,
      [currentMediaIndex]: updatedState,
    }))

    // Apply rotation to image - always rotate from original image
    try {
      const originalImage = originalPreviews[currentMediaIndex] || previews[currentMediaIndex]
      // Rotate from original by the total rotation amount
      const rotated = await rotateImage(originalImage, newRotation)
      const newEditedPreviews = [...editedPreviews]
      newEditedPreviews[currentMediaIndex] = rotated
      setEditedPreviews(newEditedPreviews)

      // Reset scale to ensure rotated image fits in container
      setScale(1)
    } catch (error) {
      console.error('Error rotating image:', error)
    }
  }

  const handleZoomIn = () => {
    const newScale = Math.min(scale * 1.2, 3)
    setScale(newScale)
  }

  const handleZoomOut = () => {
    const newScale = Math.max(scale / 1.2, 0.5)
    setScale(newScale)
  }

  const handleAspectRatio = () => {
    const ratios: Array<'free' | '1:1' | '4:5' | '16:9'> = ['free', '1:1', '4:5', '16:9']
    const currentIndex = ratios.indexOf(aspectRatio)
    const nextIndex = (currentIndex + 1) % ratios.length
    setAspectRatio(ratios[nextIndex])
  }

  const handleFilterSelect = (filter: string) => {
    setEditStates(prev => ({
      ...prev,
      [currentMediaIndex]: {
        ...prev[currentMediaIndex],
        filter,
      },
    }))
  }

  const handleAdjustmentChange = (
    key: keyof typeof currentEditState.adjustments,
    value: number
  ) => {
    setEditStates(prev => ({
      ...prev,
      [currentMediaIndex]: {
        ...prev[currentMediaIndex],
        adjustments: {
          ...prev[currentMediaIndex].adjustments,
          [key]: value,
        },
      },
    }))
  }

  const handleNext = async () => {
    if (currentStep === 'crop') {
      // Apply crop if needed before moving to filters
      if (currentMediaIndex < previews.length - 1) {
        setCurrentMediaIndex(currentMediaIndex + 1)
        setScale(1)
      } else {
        setCurrentStep('filters')
        setScale(1)
      }
    } else if (currentStep === 'filters') {
      // Apply all edits (rotation, crop, filters, adjustments) to all images before moving to details
      // Always start from originalPreviews to ensure we apply all edits from scratch
      try {
        const editedUrls = await Promise.all(
          originalPreviews.map(async (originalPreview, index) => {
            const editState = editStates[index] || defaultEditState
            // Check if there are any edits to apply
            const hasEdits = 
              editState.rotation !== 0 ||
              editState.crop.x !== 0 ||
              editState.crop.y !== 0 ||
              editState.crop.width !== 100 ||
              editState.crop.height !== 100 ||
              editState.filter !== 'original' ||
              Object.values(editState.adjustments).some(val => val !== 0)
            
            if (hasEdits) {
              return await applyAllEdits(originalPreview, editState)
            }
            return originalPreview
          })
        )
        setEditedPreviews(editedUrls)
      } catch (error) {
        console.error('Error applying edits:', error)
        // If there's an error, continue with original previews
      }
      setCurrentStep('details')
    }
  }

  const handleBack = () => {
    if (currentStep === 'crop') {
      if (currentMediaIndex > 0) {
        setCurrentMediaIndex(currentMediaIndex - 1)
        setScale(1)
      } else {
        setCurrentStep('select')
        setSelectedFiles([])
        setPreviews([])
        setEditedPreviews([])
        setOriginalPreviews([])
        setEditStates({})
      }
    } else if (currentStep === 'filters') {
      setCurrentStep('crop')
    } else if (currentStep === 'details') {
      setCurrentStep('filters')
    }
  }

  const handleCreatePost = () => {
    if (!selectedFiles.length || !user) return

    // Use edited previews if available, otherwise use original previews
    const finalPreviews = editedPreviews.length > 0 ? editedPreviews : previews

    // Create media items from selected files
    const media: MediaItem[] = finalPreviews.map((preview, index) => {
      const file = selectedFiles[index]
      const isVideo = file.type.startsWith('video/')
      return {
        url: preview,
        type: isVideo ? 'video' : 'image',
      }
    })

    const newPost: Post = {
      id: `post-${Date.now()}`,
      username: user.username,
      avatar: user.avatar,
      timestamp: 'now',
      media: media,
      likes: 0,
      comments: 0,
      isLiked: false,
      caption: caption,
      image: finalPreviews[0],
      isVideo: media.some(m => m.type === 'video'),
      // Include selected options
      explurgeInLocation: selectedLocation || undefined,
      travelingToDestination: selectedDestination || undefined,
      bucketListItem: selectedBucketListItem || undefined,
      taggedUsers: selectedUsers.length > 0 ? selectedUsers : undefined,
    }

    dispatch(addPost(newPost))
    navigate('/')
  }

  const currentPreview = editedPreviews[currentMediaIndex] || previews[currentMediaIndex]
  const currentFile = selectedFiles[currentMediaIndex]
  const isVideo = currentFile?.type.startsWith('video/')

  // Calculate CSS filters for preview
  const filterCSS = getFilterCSS(currentEditState.filter)
  const adjustmentsCSS = getAdjustmentsCSS(currentEditState.adjustments)
  const combinedFilters = `${filterCSS} ${adjustmentsCSS}`.trim()

  // Calculate transform for crop step
  // Don't apply CSS rotation since we're rotating the actual image data
  // Ensure image fits within container
  const transformStyle = {
    transform: `scale(${scale})`,
    filter: currentStep === 'crop' ? 'none' : combinedFilters || 'none',
    maxWidth: '100%',
    maxHeight: '100%',
    width: 'auto',
    height: 'auto',
  }

  return (
    <div className="create-page">
      <div className="create-modal">
        {currentStep === 'crop' && (
          <div className="crop-header">
            <button className="crop-back-button" onClick={handleBack} aria-label="Back">
              <BackArrowIcon width={24} height={24} />
            </button>
            <h2 className="crop-title">Crop</h2>
            <button className="crop-next-button" onClick={handleNext}>
              Next
            </button>
          </div>
        )}

        {currentStep === 'filters' && (
          <div className="filters-header">
            <button className="filters-back-button" onClick={handleBack} aria-label="Back">
              <BackArrowIcon width={24} height={24} />
            </button>
            <h2 className="filters-title">Edit</h2>
            <button className="filters-next-button" onClick={handleNext}>
              Next
            </button>
          </div>
        )}

        {currentStep === 'details' && (
          <div className="details-header">
            <button className="details-back-button" onClick={handleBack} aria-label="Back">
              <BackArrowIcon width={24} height={24} />
            </button>
            <h2 className="details-title">Create new post</h2>
            <button className="details-share-button" onClick={handleCreatePost}>
              Share
            </button>
          </div>
        )}

        {currentStep === 'select' && (
          <div className="modal-header">
            <h2>Create new post</h2>
            <button className="close-button" onClick={() => navigate('/')} aria-label="Close">
              <CloseIcon width={24} height={24} />
            </button>
          </div>
        )}

        <div className="modal-content">
          {currentStep === 'select' && previews.length === 0 ? (
            <div
              className={`drop-zone ${isDragging ? 'dragging' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="drop-zone-icon">
                <svg
                  width="96"
                  height="96"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                  <rect x="12" y="8" width="8" height="8" rx="1" />
                  <polygon points="16 10 18 12 20 10" />
                </svg>
              </div>
              <h3>Drag photos and videos here</h3>
              <button className="select-button" onClick={handleSelectFromComputer}>
                Select From Computer
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={handleFileInputChange}
                style={{ display: 'none' }}
              />
            </div>
          ) : currentStep === 'crop' && currentPreview ? (
            <div className="crop-container" ref={containerRef}>
              <div className="crop-media-wrapper">
                {isVideo ? (
                  <video src={currentPreview} className="crop-media" controls />
                ) : (
                  <img
                    ref={imageRef}
                    src={currentPreview}
                    alt="Crop"
                    className="crop-media"
                    style={transformStyle}
                  />
                )}
              </div>
              <div className="crop-controls">
                <button
                  className="crop-control-button"
                  onClick={handleAspectRatio}
                  aria-label="Aspect ratio"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <rect x="7" y="7" width="10" height="10" />
                  </svg>
                </button>
                <button className="crop-control-button" onClick={handleZoomIn} aria-label="Zoom in">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                </button>
                <button
                  className="crop-control-button"
                  onClick={handleZoomOut}
                  aria-label="Zoom out"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                </button>
                <button
                  className="crop-control-button"
                  onClick={handleRotate}
                  aria-label="Rotate"
                  disabled={isVideo}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
                  </svg>
                </button>
              </div>
              {previews.length > 1 && (
                <div className="crop-indicator">
                  {currentMediaIndex + 1} of {previews.length}
                </div>
              )}
            </div>
          ) : currentStep === 'filters' && currentPreview ? (
            <div className="filters-container">
              <div className="filters-preview-section">
                <div className="filters-media-wrapper">
                  {isVideo ? (
                    <video src={currentPreview} className="filters-media" controls />
                  ) : (
                    <img
                      src={currentPreview}
                      alt="Filter preview"
                      className="filters-media"
                      style={{ filter: combinedFilters || 'none' }}
                    />
                  )}
                </div>
              </div>
              <div className="filters-controls-section">
                <div className="filters-tabs">
                  <button
                    className={`filter-tab ${activeFilterTab === 'filters' ? 'active' : ''}`}
                    onClick={() => setActiveFilterTab('filters')}
                  >
                    Filters
                  </button>
                  <button
                    className={`filter-tab ${activeFilterTab === 'adjustments' ? 'active' : ''}`}
                    onClick={() => setActiveFilterTab('adjustments')}
                  >
                    Adjustments
                  </button>
                </div>

                {activeFilterTab === 'filters' && (
                  <div className="filters-grid">
                    {[
                      'aden',
                      'clarendon',
                      'crema',
                      'gingham',
                      'juno',
                      'lark',
                      'ludwig',
                      'moon',
                      'original',
                    ].map(filter => {
                      const filterCSS = getFilterCSS(filter)
                      return (
                        <button
                          key={filter}
                          className={`filter-item ${currentEditState.filter === filter ? 'active' : ''}`}
                          onClick={() => handleFilterSelect(filter)}
                        >
                          <div className="filter-thumbnail">
                            <img
                              src={currentPreview}
                              alt={filter}
                              className="filter-thumbnail-img"
                              style={{ filter: filterCSS || 'none' }}
                            />
                          </div>
                          <span className="filter-name">
                            {filter.charAt(0).toUpperCase() + filter.slice(1)}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                )}

                {activeFilterTab === 'adjustments' && (
                  <div className="adjustments-list">
                    {Object.entries(currentEditState.adjustments).map(([key, value]) => (
                      <div key={key} className="adjustment-item">
                        <div className="adjustment-label">
                          {key.charAt(0).toUpperCase() + key.slice(1)}
                        </div>
                        <div className="adjustment-control">
                          <input
                            type="range"
                            min="-100"
                            max="100"
                            value={value}
                            onChange={e =>
                              handleAdjustmentChange(
                                key as keyof typeof currentEditState.adjustments,
                                Number(e.target.value)
                              )
                            }
                            className="adjustment-slider"
                          />
                          <span className="adjustment-value">{value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : currentStep === 'details' ? (
            <div className="details-container">
              <div className="details-content">
                <div className="details-preview-section">
                  {previews.length > 0 && (
                    <div className="main-preview">
                      {selectedFiles[0]?.type.startsWith('video/') ? (
                        <video
                          src={editedPreviews[0] || previews[0]}
                          className="main-preview-media"
                          controls
                        />
                      ) : (
                        <img
                          src={editedPreviews[0] || previews[0]}
                          alt="Post preview"
                          className="main-preview-media"
                        />
                      )}
                    </div>
                  )}
                </div>
                <div className="details-form-section">
                  <div className="user-info">
                    <img
                      src={user?.avatar || ''}
                      alt={user?.username || ''}
                      className="user-avatar"
                    />
                    <span className="user-username">{user?.username || 'user'}</span>
                  </div>
                  <div className="caption-section">
                    <div className="caption-input-wrapper">
                      <textarea
                        className="caption-input"
                        placeholder="Write a caption..."
                        rows={4}
                        value={caption}
                        onChange={e => setCaption(e.target.value)}
                        maxLength={2200}
                      />
                      <button className="emoji-button" aria-label="Emoji">
                        😊
                      </button>
                    </div>
                    <div className="character-count">{caption.length.toLocaleString()}/2,200</div>
                  </div>
                  <div className="details-options">
                    <button
                      className="option-button"
                      onClick={() => navigate('/explurge-in', { 
                        state: { 
                          returnPath: '/create',
                          preservedStep: currentStep,
                          // Preserve all current selections
                          selectedLocation: selectedLocation,
                          selectedDestination: selectedDestination,
                          selectedBucketListItem: selectedBucketListItem,
                          selectedUsers: selectedUsers,
                        } 
                      })}
                    >
                      <div className="option-icon">
                        <ExplurgeInIcon width={20} height={20} />
                        <ExplurgeInOverlayIcon width={12} height={12} className="option-icon-overlay" />
                      </div>
                      <div className="option-content">
                        <span className="option-title">Explurge-In</span>
                        <span className="option-subtitle">Check-In to add Miles</span>
                        {selectedLocation && (
                          <span className="option-selected">{selectedLocation.name}</span>
                        )}
                      </div>
                      <ArrowRightIcon width={16} height={16} className="option-arrow" />
                    </button>
                    <button
                      className="option-button"
                      onClick={() =>
                        navigate('/traveling-to', { 
                          state: { 
                            returnPath: '/create',
                            preservedStep: currentStep,
                            // Preserve all current selections
                            selectedLocation: selectedLocation,
                            selectedDestination: selectedDestination,
                            selectedBucketListItem: selectedBucketListItem,
                            selectedUsers: selectedUsers,
                          } 
                        })
                      }
                    >
                      <div className="option-icon">
                        <TravelingToIcon width={20} height={20} />
                      </div>
                      <div className="option-content">
                        <span className="option-title">Traveling To</span>
                        {selectedDestination && (
                          <span className="option-selected">{selectedDestination.name}</span>
                        )}
                      </div>
                      <ArrowRightIcon width={16} height={16} className="option-arrow" />
                    </button>
                    <button
                      className="option-button"
                      onClick={() => navigate('/bucket-list', { 
                        state: { 
                          returnPath: '/create',
                          preservedStep: currentStep,
                          // Preserve all current selections
                          selectedLocation: selectedLocation,
                          selectedDestination: selectedDestination,
                          selectedBucketListItem: selectedBucketListItem,
                          selectedUsers: selectedUsers,
                        } 
                      })}
                    >
                      <div className="option-icon">
                        <CalendarIcon width={20} height={20} />
                      </div>
                      <div className="option-content">
                        <span className="option-title">Future Travel Plan</span>
                        {selectedBucketListItem && (
                          <span className="option-selected">{selectedBucketListItem.name}</span>
                        )}
                      </div>
                      <ArrowRightIcon width={16} height={16} className="option-arrow" />
                    </button>
                    <button
                      className="option-button"
                      onClick={() => navigate('/tag-people', { 
                        state: { 
                          returnPath: '/create',
                          preservedStep: currentStep,
                          // Preserve all current selections
                          selectedLocation: selectedLocation,
                          selectedDestination: selectedDestination,
                          selectedBucketListItem: selectedBucketListItem,
                          selectedUsers: selectedUsers,
                        } 
                      })}
                    >
                      <div className="option-icon">
                        <TagPeopleIcon width={20} height={20} />
                      </div>
                      <div className="option-content">
                        <span className="option-title">Tag People</span>
                        {selectedUsers.length > 0 && (
                          <span className="option-selected">{selectedUsers.length} selected</span>
                        )}
                      </div>
                      <ArrowRightIcon width={16} height={16} className="option-arrow" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default CreatePage

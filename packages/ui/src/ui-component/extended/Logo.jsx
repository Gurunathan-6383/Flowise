import sriLogo from '@/assets/images/sri_logo.jpg'

import { Typography } from '@mui/material'
import { useSelector } from 'react-redux'

// ==============================|| LOGO ||============================== //

const Logo = () => {
    const customization = useSelector((state) => state.customization)
    const isDark = customization.isDarkMode

    return (
        <div style={{ alignItems: 'center', display: 'flex', flexDirection: 'row', marginLeft: '10px', gap: 10 }}>
            <div
                style={{
                    width: 32,
                    height: 32,
                    overflow: 'hidden',
                    flexShrink: 0,
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
                }}
            >
                <img style={{ objectFit: 'cover', height: 32, width: 32 }} src={sriLogo} alt='Sri Softwarez' />
            </div>
            <Typography
                variant='h4'
                sx={{
                    fontWeight: 700,
                    fontSize: '1.15rem',
                    color: isDark ? '#ffffff' : 'text.primary',
                    letterSpacing: '-0.02em',
                    whiteSpace: 'nowrap',
                    lineHeight: 1,
                    background: isDark
                        ? 'linear-gradient(90deg, #ffffff 0%, #bdc8f0 100%)'
                        : 'linear-gradient(90deg, #1e1b4b 0%, #4f46e5 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}
            >
                Sri Softwarez
            </Typography>
        </div>
    )
}

export default Logo

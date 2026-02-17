import {
    WiDaySunny,
    WiNightClear,
    WiDayCloudy,
    WiNightAltCloudy,
    WiCloudy,
    WiRain,
    WiThunderstorm,
    WiSnow,
    WiFog
} from 'react-icons/wi';

export const getWeatherIcon = (iconCode) => {
    const iconMap = {
        '01d': WiDaySunny,
        '01n': WiNightClear,
        '02d': WiDayCloudy,
        '02n': WiNightAltCloudy,
        '03d': WiCloudy,
        '03n': WiCloudy,
        '04d': WiCloudy,
        '04n': WiCloudy,
        '09d': WiRain,
        '09n': WiRain,
        '10d': WiRain,
        '10n': WiRain,
        '11d': WiThunderstorm,
        '11n': WiThunderstorm,
        '13d': WiSnow,
        '13n': WiSnow,
        '50d': WiFog,
        '50n': WiFog
    };

    return iconMap[iconCode] || WiDaySunny;
};

export const getWeatherBackground = (iconCode) => {
    const bgMap = {
        '01d': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        '01n': 'linear-gradient(135deg, #434343 0%, #000000 100%)',
        '02d': 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
        '02n': 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
        '03d': 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        '03n': 'linear-gradient(135deg, #373b44 0%, #4286f4 100%)',
        '04d': 'linear-gradient(135deg, #d7d2cc 0%, #304352 100%)',
        '04n': 'linear-gradient(135deg, #373b44 0%, #4286f4 100%)',
        '09d': 'linear-gradient(135deg, #4b79a1 0%, #283e51 100%)',
        '09n': 'linear-gradient(135deg, #0f2027 0%, #203a43 100%)',
        '10d': 'linear-gradient(135deg, #4b79a1 0%, #283e51 100%)',
        '10n': 'linear-gradient(135deg, #0f2027 0%, #203a43 100%)',
        '11d': 'linear-gradient(135deg, #141e30 0%, #243b55 100%)',
        '11n': 'linear-gradient(135deg, #000000 0%, #434343 100%)',
        '13d': 'linear-gradient(135deg, #e6dada 0%, #274046 100%)',
        '13n': 'linear-gradient(135deg, #2c3e50 0%, #bdc3c7 100%)',
        '50d': 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)',
        '50n': 'linear-gradient(135deg, #757f9a 0%, #d7dde8 100%)'
    };

    return bgMap[iconCode] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
};

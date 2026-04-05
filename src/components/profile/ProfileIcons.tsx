import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

export type ProfileIconName =
  | 'chevronRight'
  | 'edit'
  | 'heart'
  | 'info'
  | 'language'
  | 'logout'
  | 'mail'
  | 'moon'
  | 'shield';

type ProfileIconProps = {
  color?: string;
  fill?: string;
  name: ProfileIconName;
  size?: number;
  strokeWidth?: number;
};

const ProfileIcon = ({
  color = '#0F172A',
  fill,
  name,
  size = 20,
  strokeWidth = 1.8,
}: ProfileIconProps) => {
  switch (name) {
    case 'edit':
      return (
        <Svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
        >
          <Path
            d="M12 20H21"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
          <Path
            d="M16.5 3.5A2.12 2.12 0 0 1 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
        </Svg>
      );
    case 'heart':
      return (
        <Svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={fill || 'none'}
        >
          <Path
            d="M20.84 4.61A5.5 5.5 0 0 0 12 2.5 5.5 5.5 0 0 0 3.16 4.61 5.5 5.5 0 0 0 2.5 12c0 2.28.87 4.35 2.31 5.9L12 21.5l7.19-3.6A5.5 5.5 0 0 0 21.5 12a5.5 5.5 0 0 0-.66-2.39Z"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
            fill={fill}
          />
        </Svg>
      );
    case 'language':
      return (
        <Svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
        >
          <Circle
            cx="12"
            cy="12"
            r="9"
            stroke={color}
            strokeWidth={strokeWidth}
          />
          <Path
            d="M3 12H21"
            stroke={color}
            strokeLinecap="round"
            strokeWidth={strokeWidth}
          />
          <Path
            d="M12 3C14.8 5.8 16.4 8.8 16.4 12C16.4 15.2 14.8 18.2 12 21"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
          <Path
            d="M12 3C9.2 5.8 7.6 8.8 7.6 12C7.6 15.2 9.2 18.2 12 21"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
        </Svg>
      );
    case 'moon':
      return (
        <Svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
        >
          <Path
            d="M21 12.8A9 9 0 1 1 11.2 3A7 7 0 0 0 21 12.8Z"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
        </Svg>
      );
    case 'shield':
      return (
        <Svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
        >
          <Path
            d="M12 3L19 7V12C19 16.8 16.1 19.9 12 21C7.9 19.9 5 16.8 5 12V7L12 3Z"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
        </Svg>
      );
    case 'info':
      return (
        <Svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
        >
          <Circle
            cx="12"
            cy="12"
            r="9"
            stroke={color}
            strokeWidth={strokeWidth}
          />
          <Path
            d="M12 11V16"
            stroke={color}
            strokeLinecap="round"
            strokeWidth={strokeWidth}
          />
          <Path
            d="M12 8H12.01"
            stroke={color}
            strokeLinecap="round"
            strokeWidth={strokeWidth + 0.8}
          />
        </Svg>
      );
    case 'mail':
      return (
        <Svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
        >
          <Path
            d="M4 6H20V18H4V6Z"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
          <Path
            d="M4 7L12 13L20 7"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
        </Svg>
      );
    case 'logout':
      return (
        <Svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
        >
          <Path
            d="M9 21H5C4.4 21 4 20.6 4 20V4C4 3.4 4.4 3 5 3H9"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
          <Path
            d="M16 17L21 12L16 7"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
          <Path
            d="M21 12H9"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
        </Svg>
      );
    case 'chevronRight':
    default:
      return (
        <Svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
        >
          <Path
            d="M9 6L15 12L9 18"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          />
        </Svg>
      );
  }
};

export default ProfileIcon;

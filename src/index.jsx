import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';

import {ThemeProvider} from 'emotion-theming';
import { preset } from '@rebass/preset';

const theme = {
  ...preset,
  buttons: {
    ...preset.buttons,
    secondaryOutline: {variant: "buttons.primary", color: "secondary", bg: "transparent", boxShadow: "inset 0 0 2px"}
  },
  colors: {
    ...preset.colors,
    secondary: '#a3005f',
  }
};

ReactDOM.render(<ThemeProvider theme={theme}><App /></ThemeProvider>, document.getElementById('root'));

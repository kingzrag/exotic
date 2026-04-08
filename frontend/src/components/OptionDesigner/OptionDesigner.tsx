import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Button,
} from '@mui/material';
import BarrierForm from './BarrierForm';
import AsianForm from './AsianForm';
import BasketForm from './BasketForm';
import LookbackForm from './LookbackForm';
import RainbowForm from './RainbowForm';

type OptionType = 'barrier' | 'asian' | 'basket' | 'lookback' | 'rainbow';

const OptionDesigner: React.FC = () => {
  const [optionType, setOptionType] = useState<OptionType>('barrier');

  const renderForm = () => {
    switch (optionType) {
      case 'barrier':
        return <BarrierForm />;
      case 'asian':
        return <AsianForm />;
      case 'basket':
        return <BasketForm />;
      case 'lookback':
        return <LookbackForm />;
      case 'rainbow':
        return <RainbowForm />;
      default:
        return null;
    }
  };

  return (
    <Card sx={{ maxWidth: 800, margin: '20px auto' }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Design Exotic Option
        </Typography>
        
        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel>Option Type</InputLabel>
          <Select
            value={optionType}
            label="Option Type"
            onChange={(e) => setOptionType(e.target.value as OptionType)}
          >
            <MenuItem value="barrier">Barrier Option</MenuItem>
            <MenuItem value="asian">Asian Option</MenuItem>
            <MenuItem value="basket">Basket Option</MenuItem>
            <MenuItem value="lookback">Lookback Option</MenuItem>
            <MenuItem value="rainbow">Rainbow Option</MenuItem>
          </Select>
        </FormControl>

        {renderForm()}
      </CardContent>
    </Card>
  );
};

export default OptionDesigner;

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Grid,
} from '@mui/material';

interface AsianFormData {
  optionType: 'call' | 'put';
  averagingType: 'arithmetic' | 'geometric';
  spot: number;
  strike: number;
  volatility: number;
  riskFreeRate: number;
  dividendYield: number;
  maturity: number;
  averagingPeriod: number;
}

const AsianForm: React.FC = () => {
  const { control, handleSubmit, formState: { errors } } = useForm<AsianFormData>({
    defaultValues: {
      optionType: 'call',
      averagingType: 'arithmetic',
      spot: 100,
      strike: 100,
      volatility: 0.2,
      riskFreeRate: 0.05,
      dividendYield: 0,
      maturity: 1,
      averagingPeriod: 252,
    },
  });

  const onSubmit = async (data: AsianFormData) => {
    alert('Asian option created!');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Controller
            name="optionType"
             control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel>Option Type</InputLabel>
                <Select {...field} label="Option Type">
                  <MenuItem value="call">Call</MenuItem>
                  <MenuItem value="put">Put</MenuItem>
                </Select>
              </FormControl>
            )}
          />
        </Grid>

        <Grid item xs={6}>
          <Controller
            name="averagingType"
             control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel>Averaging Type</InputLabel>
                <Select {...field} label="Averaging Type">
                  <MenuItem value="arithmetic">Arithmetic</MenuItem>
                  <MenuItem value="geometric">Geometric</MenuItem>
                </Select>
              </FormControl>
            )}
          />
        </Grid>

        <Grid item xs={6}>
          <Controller
            name="spot"
            control={control}
            rules={{ required: true, min: 0.01 }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Spot Price"
                type="number"
                error={!!errors.spot}
              />
            )}
          />
        </Grid>

        <Grid item xs={6}>
          <Controller
            name="strike"
             control={control}
             rules={{ required: true, min: 0.01 }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Strike Price"
                type="number"
                error={!!errors.strike}
              />
            )}
          />
        </Grid>

        <Grid item xs={6}>
          <Controller
            name="volatility"
            control={control}
            rules={{ required: true, min: 0.01, max: 2 }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Volatility"
                type="number"
                inputProps={{ step: 0.01 }}
                error={!!errors.volatility}
              />
            )}
          />
        </Grid>

        <Grid item xs={6}>
          <Controller
            name="riskFreeRate"
             control={control}
             rules={{ required: true }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Risk-Free Rate"
                type="number"
                inputProps={{ step: 0.01 }}
                error={!!errors.riskFreeRate}
              />
            )}
          />
        </Grid>

        <Grid item xs={4}>
          <Controller
            name="dividendYield"
             control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Dividend Yield"
                type="number"
                inputProps={{ step: 0.01 }}
                error={!!errors.dividendYield}
              />
            )}
          />
        </Grid>

        <Grid item xs={4}>
          <Controller
            name="maturity"
             control={control}
             rules={{ required: true, min: 0.01 }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Maturity (years)"
                type="number"
                inputProps={{ step: 0.1 }}
                error={!!errors.maturity}
              />
            )}
          />
        </Grid>

        <Grid item xs={4}>
          <Controller
            name="averagingPeriod"
             control={control}
             rules={{ required: true, min: 1 }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Averaging Period (days)"
                type="number"
                error={!!errors.averagingPeriod}
              />
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
          >
            Create Asian Option
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default AsianForm;

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Grid,
} from '@mui/material';

interface LookbackFormData {
  optionType: 'call' | 'put';
  lookbackType: 'fixed' | 'floating';
  spot: number;
  strike: number;
  volatility: number;
  riskFreeRate: number;
  dividendYield: number;
  maturity: number;
}

const LookbackForm: React.FC = () => {
  const { control, handleSubmit, formState: { errors } } = useForm<LookbackFormData>({
    defaultValues: {
      optionType: 'call',
      lookbackType: 'floating',
      spot: 100,
      strike: 100,
      volatility: 0.2,
      riskFreeRate: 0.05,
      dividendYield: 0,
      maturity: 1,
    },
  });

  const onSubmit = async (data: LookbackFormData) => {
    alert('Lookback option created!');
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
            name="lookbackType"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel>Lookback Type</InputLabel>
                <Select {...field} label="Lookback Type">
                  <MenuItem value="fixed">Fixed Strike</MenuItem>
                  <MenuItem value="floating">Floating Strike</MenuItem>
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

        <Grid item xs={6}>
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

        <Grid item xs={6}>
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

        <Grid item xs={12}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            size="large"
          >
            Create Lookback Option
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default LookbackForm;

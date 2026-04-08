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
import { optionApi, pricingApi } from '../../services/api';

interface BarrierFormData {
  optionType: 'call' | 'put';
  barrierType: 'up-in' | 'up-out' | 'down-in' | 'down-out';
  spot: number;
  strike: number;
  barrier: number;
  volatility: number;
  riskFreeRate: number;
  dividendYield: number;
  maturity: number;
  rebate: number;
}

const BarrierForm: React.FC = () => {
  const { control, handleSubmit, formState: { errors } } = useForm<BarrierFormData>({
    defaultValues: {
      optionType: 'call',
      barrierType: 'down-out',
      spot: 100,
      strike: 100,
      barrier: 90,
      volatility: 0.2,
      riskFreeRate: 0.05,
      dividendYield: 0,
      maturity: 1,
      rebate: 0,
    },
  });

  const onSubmit = async (data: BarrierFormData) => {
    try {
      const optionResponse = await optionApi.create({
        option_type: 'barrier',
        subtype: data.barrierType,
        parameters: data,
      });

      const pricingResponse = await pricingApi.price({
        option_id: optionResponse.data.id,
        pricing_method: 'monte_carlo',
        num_simulations: 100000,
      });

      alert(`Option Value: ${pricingResponse.data.value.toFixed(4)}`);
    } catch (error) {
      alert('Failed to price option');
    }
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
            name="barrierType"
             control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel>Barrier Type</InputLabel>
                <Select {...field} label="Barrier Type">
                  <MenuItem value="up-in">Up-and-In</MenuItem>
                  <MenuItem value="up-out">Up-and-Out</MenuItem>
                  <MenuItem value="down-in">Down-and-In</MenuItem>
                  <MenuItem value="down-out">Down-and-Out</MenuItem>
                </Select>
              </FormControl>
            )}
          />
        </Grid>

        <Grid item xs={4}>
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

        <Grid item xs={4}>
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

        <Grid item xs={4}>
          <Controller
            name="barrier"
            control={control}
            rules={{ required: true, min: 0.01 }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Barrier Level"
                type="number"
                error={!!errors.barrier}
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
            name="rebate"
             control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Rebate"
                type="number"
                error={!!errors.rebate}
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
            Price Option
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default BarrierForm;

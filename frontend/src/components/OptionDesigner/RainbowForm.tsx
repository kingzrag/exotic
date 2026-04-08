import React, { useState } from 'react';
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
  Typography,
  IconButton,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

interface RainbowFormData {
  optionType: string;
  rainbowType: string;
  numAssets: number;
  spots: number[];
  strike: number;
  volatilities: number[];
  riskFreeRate: number;
  maturity: number;
}

const RainbowForm: React.FC = () => {
  const [numAssets, setNumAssets] = useState<number>(2);
  
  const { control, handleSubmit, formState: { errors } } = useForm<RainbowFormData>({
    defaultValues: {
      optionType: 'call',
      rainbowType: 'best-of',
      numAssets: 2,
      spots: [100, 100],
      strike: 100,
      volatilities: [0.2, 0.2],
      riskFreeRate: 0.05,
      maturity: 1,
    },
  });

  const onSubmit = async (data: RainbowFormData) => {
    alert('Rainbow option created!');
  };

  const addAsset = () => {
    if (numAssets < 5) {
      setNumAssets(numAssets + 1);
    }
  };

  const removeAsset = () => {
    if (numAssets > 2) {
      setNumAssets(numAssets - 1);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="h6" gutterBottom>
            Rainbow Option Configuration
          </Typography>
        </Grid>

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
            name="rainbowType"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel>Rainbow Type</InputLabel>
                <Select {...field} label="Rainbow Type">
                  <MenuItem value="best-of">Best Of</MenuItem>
                  <MenuItem value="worst-of">Worst Of</MenuItem>
                  <MenuItem value="best-of-each">Best Of Each</MenuItem>
                </Select>
              </FormControl>
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <Box display="flex" alignItems="center" gap={2}>
            <Typography>Number of Assets: {numAssets}</Typography>
            <IconButton onClick={addAsset} color="primary" size="small">
              <AddIcon />
            </IconButton>
            <IconButton onClick={removeAsset} color="error" size="small">
              <DeleteIcon />
            </IconButton>
          </Box>
        </Grid>

        {Array.from({ length: numAssets }).map((_, index) => (
          <React.Fragment key={index}>
            <Grid item xs={6}>
              <Controller
                name={`spots.${index}` as any}
                control={control}
                defaultValue={100}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label={`Asset ${index + 1} Spot Price`}
                    type="number"
                    inputProps={{ step: 0.01 }}
                  />
                )}
              />
            </Grid>
            <Grid item xs={6}>
              <Controller
                name={`volatilities.${index}` as any}
                control={control}
                defaultValue={0.2}
                render={({ field }) => (
                  <TextField
                    {...field}
                    fullWidth
                    label={`Asset ${index + 1} Volatility`}
                    type="number"
                    inputProps={{ step: 0.01 }}
                  />
                )}
              />
            </Grid>
          </React.Fragment>
        ))}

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
                inputProps={{ step: 0.01 }}
                error={!!errors.strike}
                helperText={errors.strike ? 'Strike price is required' : ''}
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

        <Grid item xs={12}>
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
            Create Rainbow Option
          </Button>
        </Grid>
      </Grid>
    </form>
  );
};

export default RainbowForm;

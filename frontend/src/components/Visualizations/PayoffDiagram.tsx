import React, { useMemo } from 'react';
import Plot from 'react-plotly.js';
import { Card, CardContent, Typography } from '@mui/material';

interface PayoffDiagramProps {
  optionType: 'call' | 'put';
  strike: number;
  barrier?: number;
  barrierType?: string;
  premium: number;
}

const PayoffDiagram: React.FC<PayoffDiagramProps> = ({
  optionType,
  strike,
  barrier,
  barrierType,
  premium,
}) => {
  const data = useMemo(() => {
    const spotPrices = Array.from({ length: 200 }, (_, i) => strike * 0.5 + i * strike * 0.01);
    
    const payoffs = spotPrices.map(S => {
      let payoff = 0;
      
      if (barrier && barrierType) {
        const isKnockedOut = 
          (barrierType.includes('down') && S < barrier) ||
          (barrierType.includes('up') && S > barrier);
        
        if (!isKnockedOut || barrierType.includes('in')) {
          payoff = optionType === 'call' 
            ? Math.max(S - strike, 0) 
            : Math.max(strike - S, 0);
        }
      } else {
        payoff = optionType === 'call'
          ? Math.max(S - strike, 0)
          : Math.max(strike - S, 0);
      }
      
      return payoff - premium;
    });

    return [{
      x: spotPrices,
      y: payoffs,
      type: 'scatter',
      mode: 'lines',
      name: 'Payoff',
      line: { color: '#1976d2', width: 3 },
    }];
  }, [optionType, strike, barrier, barrierType, premium]);

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Payoff Diagram
        </Typography>
        <Plot
          data={data as any}
          layout={{
            width: 700,
            height: 400,
            xaxis: { title: 'Spot Price' },
            yaxis: { title: 'Profit/Loss' },
            hovermode: 'closest',
            shapes: barrier ? [{
              type: 'line',
              x0: barrier,
              x1: barrier,
              y0: -premium,
              y1: Math.max(...data[0].y),
              line: { color: 'red', dash: 'dash', width: 2 },
            }] : [],
          }}
          config={{ displayModeBar: false }}
        />
      </CardContent>
    </Card>
  );
};

export default PayoffDiagram;

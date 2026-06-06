import { Opportunity } from '@/data/opportunities';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessIcon from '@mui/icons-material/Business';

interface Props {
  opportunity: Opportunity;
}

const categoryColors: Record<Opportunity['category'], 'primary' | 'secondary' | 'success'> = {
  'Internship': 'primary',
  'Student Club': 'secondary',
  'Part-time': 'success',
};

export default function OpportunityCard({ opportunity }: Props) {
  const { title, company, category, location, isPaid, description } = opportunity;

  return (
    <Card
      elevation={2}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 3 }}>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Chip
            label={category}
            color={categoryColors[category]}
            size="small"
            sx={{ fontWeight: 600, borderRadius: 1 }}
          />
          <Chip
            label={isPaid ? 'Paid' : 'Unpaid'}
            variant="outlined"
            size="small"
            sx={{ borderRadius: 1 }}
          />
        </Box>

        <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
            {title}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
          <BusinessIcon sx={{ fontSize: 15, color: 'text.secondary' }} />
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
            {company}
        </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
          <LocationOnIcon sx={{ fontSize: 15, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {location}
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            {description}
        </Typography>

      </CardContent>
    </Card>
  );
}
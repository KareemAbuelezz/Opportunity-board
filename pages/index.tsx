import { useState, useMemo } from 'react';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { MOCK_DATA } from '@/data/opportunities';
import OpportunityCard from '@/components/OpportunityCard';
import SearchBar from '@/components/SearchBar';
import CategoryFilter, { Category } from '@/components/CategoryFilter';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const filteredOpportunities = useMemo(() => {
    return MOCK_DATA.filter((opportunity) => {
      const matchesSearch =
        opportunity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        opportunity.company.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' || opportunity.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <Box sx={{ backgroundColor: '#f5f7fa', minHeight: '100vh', py: 6 }}>
      <Container maxWidth="lg">

        {/* Header */}
        <Box sx={{ mb: 5, textAlign: 'center' }}>
          <Typography variant="h3" gutterBottom sx={{ fontWeight: 800, color: '#1a1a2e' }}>
            Opportunity Board
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Discover internships, part-time roles, and student clubs tailored for you
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            gap: 2,
            mb: 4,
            flexWrap: 'wrap',
          }}
        >
          <Box sx={{ flexGrow: 1, minWidth: 260 }}>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </Box>
          <CategoryFilter value={selectedCategory} onChange={setSelectedCategory} />
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Showing {filteredOpportunities.length} of {MOCK_DATA.length} opportunities
        </Typography>

        {filteredOpportunities.length > 0 ? (
          <Grid container spacing={3} columns={12}>
            {filteredOpportunities.map((opportunity) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={opportunity.id}>
                <OpportunityCard opportunity={opportunity} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h6" color="text.secondary">
              No opportunities found
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Try adjusting your search or filter
            </Typography>
          </Box>
        )}

      </Container>
    </Box>
  );
}
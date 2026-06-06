import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from '@mui/material/InputAdornment';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <TextField
      fullWidth
      variant="outlined"
      placeholder="Search by title or company..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      slotProps={{
        input: {
            startAdornment: (
            <InputAdornment position="start">
                 <SearchIcon color="action" />
             </InputAdornment>
            ),
        },
    }}
      sx={{
        backgroundColor: 'white',
        borderRadius: 2,
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
        },
      }}
    />
  );
}
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

export type Category = 'All' | 'Internship' | 'Student Club' | 'Part-time';

const CATEGORIES: Category[] = ['All', 'Internship', 'Student Club', 'Part-time'];

interface Props {
  value: Category;
  onChange: (value: Category) => void;
}

export default function CategoryFilter({ value, onChange }: Props) {
  const handleChange = (e: SelectChangeEvent) => {
    onChange(e.target.value as Category);
  };

  return (
    <FormControl
      sx={{
        minWidth: 200,
        backgroundColor: 'white',
        borderRadius: 2,
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
        },
      }}
    >
      <InputLabel>Category</InputLabel>
      <Select value={value} label="Category" onChange={handleChange}>
        {CATEGORIES.map((cat) => (
          <MenuItem key={cat} value={cat}>
            {cat}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
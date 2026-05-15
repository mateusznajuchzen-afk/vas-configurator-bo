import { useParams, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Chip,
} from '@mui/material';
import { ArrowLeft } from 'lucide-react';

export default function VASFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Shopping' as 'Shopping' | 'Travel',
    tenant: 'Lithuania',
    pricingType: 'Internal' as 'Internal' | 'External',
    availability: '',
    status: 'Draft' as 'Active' | 'Inactive' | 'Draft',
  });

  const tenants = [
    { value: 'Lithuania', label: '🇪🇺 Lithuania' },
    { value: 'UK', label: '🇬🇧 UK' },
    { value: 'Singapore', label: '🇸🇬 Singapore' },
    { value: 'Poland', label: '🇵🇱 Poland' },
    { value: 'Germany', label: '🇩🇪 Germany' },
    { value: 'France', label: '🇫🇷 France' },
    { value: 'Spain', label: '🇪🇸 Spain' },
    { value: 'Italy', label: '🇮🇹 Italy' },
    { value: 'Netherlands', label: '🇳🇱 Netherlands' },
    { value: 'Sweden', label: '🇸🇪 Sweden' },
  ];

  useEffect(() => {
    if (isEditMode) {
      // Mock data for edit mode - in real app, fetch from API
      setFormData({
        name: 'Premium Shopping Package',
        category: 'Shopping',
        tenant: 'Lithuania',
        pricingType: 'Internal',
        availability: '5/7',
        status: 'Active',
      });
    }
  }, [isEditMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    navigate('/');
  };

  return (
    <Box sx={{ bgcolor: 'white', minHeight: '100vh' }}>
      <Box sx={{ p: 8 }}>
        <Box sx={{ mb: 4 }}>
          <Button
            startIcon={<ArrowLeft size={20} />}
            onClick={() => navigate('/')}
            sx={{
              color: '#222',
              textTransform: 'none',
              fontWeight: 700,
              fontSize: '21px',
              lineHeight: '32px',
              mb: 3,
              gap: '16px',
              '&:hover': { bgcolor: 'transparent' },
            }}
          >
            Back to VAS List
          </Button>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
            {isEditMode ? 'Edit VAS' : 'Create New VAS'}
          </Typography>
          <Typography variant="body2" sx={{ color: '#666' }}>
            {isEditMode
              ? 'Update the details of your Value Added Service'
              : 'Configure a new Value Added Service for your tenants'}
          </Typography>
        </Box>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            maxWidth: 800,
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
          }}
        >
          <FormControl fullWidth>
            <TextField
              label="VAS Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
            />
          </FormControl>

          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={formData.category}
                label="Category"
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value as 'Shopping' | 'Travel' })
                }
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="Shopping">Shopping</MenuItem>
                <MenuItem value="Travel">Travel</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Tenant</InputLabel>
              <Select
                value={formData.tenant}
                label="Tenant"
                onChange={(e) => setFormData({ ...formData, tenant: e.target.value })}
                sx={{ borderRadius: 2 }}
              >
                {tenants.map((tenant) => (
                  <MenuItem key={tenant.value} value={tenant.value}>
                    {tenant.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
            <FormControl fullWidth>
              <InputLabel>Pricing Type</InputLabel>
              <Select
                value={formData.pricingType}
                label="Pricing Type"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    pricingType: e.target.value as 'Internal' | 'External',
                  })
                }
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="Internal">Internal</MenuItem>
                <MenuItem value="External">External</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <TextField
                label="Availability (e.g., 5/7)"
                value={formData.availability}
                onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                required
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
            </FormControl>
          </Box>

          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              value={formData.status}
              label="Status"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value as 'Active' | 'Inactive' | 'Draft',
                })
              }
              sx={{ borderRadius: 2 }}
            >
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
              <MenuItem value="Draft">Draft</MenuItem>
            </Select>
          </FormControl>

          <Box sx={{ display: 'flex', gap: 3, mt: 2 }}>
            <Button
              variant="outlined"
              onClick={() => navigate('/')}
              sx={{
                textTransform: 'none',
                px: 4,
                borderRadius: '4px',
                fontWeight: 700,
                height: '40px',
                borderWidth: '2px',
                borderColor: '#4285f4',
                color: '#4285f4',
                bgcolor: 'white',
                boxShadow: 'none',
                '&:hover': {
                  borderWidth: '2px',
                  borderColor: '#4285f4',
                  bgcolor: 'white',
                  boxShadow: 'none',
                },
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={{
                bgcolor: '#4285f4',
                textTransform: 'none',
                px: 4,
                borderRadius: '4px',
                fontWeight: 700,
                height: '40px',
                boxShadow: 'none',
                '&:hover': { bgcolor: '#3367d6', boxShadow: 'none' },
              }}
            >
              {isEditMode ? 'Update VAS' : 'Create VAS'}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
